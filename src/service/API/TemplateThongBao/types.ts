// Template types for template-controller

export interface TemplateRequest {
  type: string;
  title: string;
  message: string;
  icon?: string;
  clickAction?: string;
  sound?: string;
  badge?: string;
}

export interface TemplateResponse {
  id: string;
  type: string;
  title: string;
  message: string;
  icon?: string;
  clickAction?: string;
  sound?: string;
  badge?: string;
}
