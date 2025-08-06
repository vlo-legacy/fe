import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import JoditEditor from 'jodit-react';
import ImageUploadModal from '../ImageUploadModal';
import './style.less';
import { MINIO_ROOT_PATH } from '@/constants/common';
import { ContentRef } from '@/pages/ChinhSachVaQuyDinh/type';

interface CKEditorProps {
  onReady?: () => void;
  readonly?: boolean;
}

const CKEditor = forwardRef<ContentRef, CKEditorProps>(({ onReady, readonly = false }, ref) => {
  const [content, setContent] = useState<string | null>(null);
  const [showImageModal, setShowImageModal] = useState(false);
  const editorRef = useRef<any>(null);
  const cursorPositionRef = useRef<Range | null>(null);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);

  useEffect(() => {
    if (onReady) onReady();
  }, []);

  const saveCursorPosition = () => {
    const editorInstance = editorRef.current;
    if (editorInstance) {
      const selection = window.getSelection();
      if (selection && selection.rangeCount > 0) {
        cursorPositionRef.current = selection.getRangeAt(0).cloneRange();
      }
    }
  };

  const restoreCursorPosition = () => {
    if (cursorPositionRef.current) {
      const selection = window.getSelection();
      if (selection) {
        selection.removeAllRanges();
        selection.addRange(cursorPositionRef.current);
      }
    }
  };

  // expose editor ref and methods to parent
  useImperativeHandle(
    ref,
    () => ({
      content: content,
      setContent: (content: string) => setContent(content),
      // Method để extract và upload ảnh từ content
      extractAndUploadImages: async () => {
        const tempDiv = document.createElement('div');

        if (!content) return null;

        tempDiv.innerHTML = content;
        const imgElements = tempDiv.querySelectorAll('img');
        const imagePromises: Promise<{ originalSrc: string; minioUrl: string }>[] = [];

        imgElements.forEach((img) => {
          const src = img.getAttribute('src');
          if (src && src.startsWith('data:image')) {
            // Convert base64 to file and upload
            const promise = uploadBase64Image(src).then((minioUrl) => ({
              originalSrc: src,
              minioUrl
            }));
            imagePromises.push(promise);
          }
        });

        if (imagePromises.length === 0) {
          return content; // No images to upload
        }

        try {
          const results = await Promise.all(imagePromises);
          let updatedContent = content;
          // Track uploaded images for potential rollback
          const newUploadedImages = results.map((result) => result.minioUrl);
          setUploadedImages((prev) => [...prev, ...newUploadedImages]);
          // Replace base64 images with MinIO URLs
          results.forEach(({ originalSrc, minioUrl }) => {
            updatedContent = updatedContent.replace(originalSrc, `${MINIO_ROOT_PATH}${minioUrl}`);
          });
          // setContent(updatedContent); // Không cập nhật editor trực tiếp
          return updatedContent;
        } catch (error) {
          // eslint-disable-next-line no-console
          console.error('Error uploading images:', error);
          throw error;
        }
      },
      // Method để rollback (xóa ảnh đã upload) khi có lỗi
      rollbackUploadedImages: async () => {
        if (uploadedImages.length === 0) return;
        try {
          const { deleteImage } = await import('../../../service/API/minio');
          const deletePromises = uploadedImages.map((imagePath) => {
            const cleanPath = imagePath.split('=')[1];
            deleteImage(cleanPath);
          });
          await Promise.all(deletePromises);
          setUploadedImages([]); // Clear the list after successful deletion
        } catch (error) {
          // Even if rollback fails, clear the list to avoid memory leaks
          setUploadedImages([]);
        }
      }
    }),
    [content, uploadedImages]
  );

  // Hàm upload base64 image lên MinIO
  const uploadBase64Image = async (base64Data: string): Promise<string> => {
    try {
      // Convert base64 to file
      const response = await fetch(base64Data);
      const blob = await response.blob();
      const file = new File([blob], 'image.jpg', { type: blob.type });
      // Upload to MinIO
      const formData = new FormData();
      formData.append('image', file);
      const { uploadImage } = await import('../../../service/API/minio');
      const res = await uploadImage(formData);
      return res.data;
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Error uploading base64 image:', error);
      throw error;
    }
  };

  // Hàm chèn ảnh dưới dạng base64 vào editor
  const insertImages = (urls: string[]) => {
    const imagesHtml = urls.map((url) => `<img src="${url}" alt="uploaded" style="max-width:100%;" />`).join('');
    editorRef.current.selection.selectRange(cursorPositionRef.current);
    editorRef.current.selection.insertHTML(imagesHtml);
    setContent(editorRef.current.value);
  };

  const config = {
    iframe: false,
    readonly,
    events: {
      afterInit: (instance: any) => {
        editorRef.current = instance;
      },
      click: saveCursorPosition,
      keyup: saveCursorPosition,
      focus: restoreCursorPosition
    },
    toolbarSticky: true,
    globalFullSize: false,
    width: '100%',
    minHeight: 300,
    language: 'vi',
    askBeforePasteHTML: false,
    defaultActionOnPaste: 'insert_as_html',
    // Disable image properties dialog on double click
    image: {
      openOnDblClick: false,
      editImage: false
    },
    buttons: [
      'bold',
      'italic',
      'underline',
      '|',
      'ul',
      'ol',
      '|',
      'font',
      'fontsize',
      'brush',
      '|',
      'left',
      'center',
      'right',
      '|',
      'undo',
      'redo',
      '|',
      'table',
      'link',
      '|',
      'fullsize',
      'source',
      '|'
    ],
    controls: {
      font: {
        list: {
          'Poppins,sans-serif': 'Poppins',
          'Arial,sans-serif': 'Arial',
          'Georgia,serif': 'Georgia',
          'Times New Roman,serif': 'Times New Roman'
        }
      }
    },
    style: {
      fontFamily: 'Poppins, Arial, sans-serif', // Default font for content
      fontSize: '14px'
    },
    extraButtons: [
      {
        name: 'customImageUpload',
        iconURL: 'https://cdn-icons-png.flaticon.com/512/1829/1829586.png', // icon upload
        exec: () => setShowImageModal(true),
        tooltip: 'Upload ảnh từ máy tính'
      },
      {
        name: 'clear',
        iconURL: '/img/clean.png', // icon clear
        exec: () => setContent(null),
        tooltip: 'Xóa nội dung'
      }
    ],
    uploader: {
      insertImageAsBase64URI: true
    }
  };

  return (
    <div>
      <link
        href='https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap'
        rel='stylesheet'
      />

      <JoditEditor
        value={content ?? ''}
        config={config as any}
        onBlur={(content) => {
          setContent(content);
          saveCursorPosition();
        }}
        onChange={() => saveCursorPosition()}
      />
      <ImageUploadModal
        open={showImageModal}
        onClose={() => setShowImageModal(false)}
        onDone={(urls) => {
          // Chèn ảnh dưới dạng base64 vào editor (không upload MinIO ngay)
          insertImages(urls);
          setShowImageModal(false);
        }}
      />
    </div>
  );
});

CKEditor.displayName = 'CKEditor';

export default CKEditor;
