# Frontend Application

A React TypeScript application built with modern tools and best practices.

## Technology Stack

- React with TypeScript
- Vite as build tool
- Tailwind CSS for styling
- Nginx for deployment
- GitLab CI/CD integration

## Project Structure

```
src/
├── assets/         # Static assets (fonts, images, styles)
├── components/     # Reusable UI components
├── config/         # Application configuration
├── constants/      # Constants and enums
├── hooks/          # Custom React hooks
├── layout/         # Layout components
├── locale/         # Internationalization
├── pages/         # Page components
├── routes/        # Routing configuration
├── service/       # API services
├── store/         # State management
├── styles/        # Global styles
├── typings/       # TypeScript type definitions
└── utilities/     # Utility functions
```

## Getting Started

### Prerequisites

1. Node.js (v16.18.85 or higher)
2. npm (v8 or higher) or yarn (v1.22 or higher)
3. Git

### Development Tools
- Visual Studio Code (recommended)
- Chrome DevTools
- React Developer Tools
- Redux DevTools

### Installation

1. Clone the repository:
```bash
git clone http://0cf698f8d67a/gtcc/fe.git
cd fe
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Create environment file:
```bash
cp env.sh.example env.sh
```

### Development

Available scripts:

```bash
# Start development server
npm start
# or
yarn start

# Type checking
npm run typecheck
# or
yarn typecheck

# Linting
npm run lint
# or
yarn lint

# Fix linting issues
npm run lint:fix
# or
yarn lint:fix

# Format code
npm run prettier:fix
# or
yarn prettier:fix

# Clean cache and reinstall dependencies
npm run clean:cache
# or
yarn clean:cache
```

### GraphQL Setup and Usage

The project uses Apollo Client for GraphQL integration. Here's how to work with GraphQL:

1. **Setup Apollo Client**
```typescript
// src/service/graphql/client.ts
import { ApolloClient, InMemoryCache } from '@apollo/client';

const client = new ApolloClient({
  uri: 'YOUR_GRAPHQL_ENDPOINT',
  cache: new InMemoryCache()
});
```

2. **Define Types and Queries**
```typescript
// src/service/graphql/queries.ts
import { gql } from '@apollo/client';

export const YOUR_QUERY = gql`
  query YourQuery {
    field {
      id
      name
    }
  }
`;
```

3. **Using in Components**
```typescript
import { useQuery } from '@apollo/client';
import { YOUR_QUERY } from '@/service/graphql/queries';

const YourComponent = () => {
  const { loading, error, data } = useQuery(YOUR_QUERY);
  // Handle data...
};
```

### Adding New Services

To add a new service:

1. Create a new service file in `src/service/`:
```typescript
// src/service/newService.ts
import axios from 'axios';

const BASE_URL = '/api/your-endpoint';

export const newService = {
  getData: async () => {
    const response = await axios.get(`${BASE_URL}/data`);
    return response.data;
  },
  // Add other methods...
};
```

2. Add types in `src/typings/`:
```typescript
// src/typings/newService.ts
export interface YourDataType {
  id: string;
  name: string;
  // Add other properties...
}
```

3. Use in components:
```typescript
import { newService } from '@/service/newService';
import type { YourDataType } from '@/typings/newService';

// Use in async functions or effects
const data = await newService.getData();
```

### Building for Production

```bash
npm run build
# or
yarn build
```

## Project Features

The application includes:

- Authentication and Authorization
  - Login/Logout functionality
  - Role-based access control
  - MFA (Multi-Factor Authentication) support
- User Management
  - System account management
  - Bank account management
  - Family relationship management
- Configuration Management
  - Template configuration
  - Search limit configuration
  - OTP management
- Dashboard and Reports
  - Data visualization with charts
  - Bank account reports review
  - Manual review system
- Administrative Features
  - Country management
  - Administrative boundary management
  - Social media link management
- Internationalization
  - Vietnamese language support
  - Extensible for other languages

## Development Guidelines

### Code Organization

1. Place new components in the appropriate directory under `src/components/`
2. Use custom hooks from `src/hooks/` for shared logic
3. Add new pages under `src/pages/`
4. Configure routes in `src/routes/index.tsx`

### Best Practices

1. Use TypeScript types/interfaces for all props and state
2. Implement proper error handling and loading states
3. Follow the established component structure
4. Use custom hooks for reusable logic
5. Keep components small and focused
6. Use proper data fetching patterns

## Deployment

The application is configured to be deployed using Docker and Nginx. The deployment process is automated through GitLab CI/CD.

1. Build the Docker image:
```bash
docker build -t fe-app .
```

2. Run the container:
```bash
docker run -p 80:80 fe-app
```

## Contributing

1. Create a new branch for your feature
2. Make your changes
3. Submit a merge request
4. Ensure CI/CD pipeline passes
5. Request code review

## Support

For any issues or questions, please contact the development team through GitLab issues.

When you're ready to make this README your own, just edit this file and use the handy template below (or feel free to structure it however you want - this is just a starting point!). Thanks to [makeareadme.com](https://www.makeareadme.com/) for this template.

## Suggestions for a good README

Every project is different, so consider which of these sections apply to yours. The sections used in the template are suggestions for most open source projects. Also keep in mind that while a README can be too long and detailed, too long is better than too short. If you think your README is too long, consider utilizing another form of documentation rather than cutting out information.

## Name
Choose a self-explaining name for your project.

## Description
Let people know what your project can do specifically. Provide context and add a link to any reference visitors might be unfamiliar with. A list of Features or a Background subsection can also be added here. If there are alternatives to your project, this is a good place to list differentiating factors.

## Badges
On some READMEs, you may see small images that convey metadata, such as whether or not all the tests are passing for the project. You can use Shields to add some to your README. Many services also have instructions for adding a badge.

## Visuals
Depending on what you are making, it can be a good idea to include screenshots or even a video (you'll frequently see GIFs rather than actual videos). Tools like ttygif can help, but check out Asciinema for a more sophisticated method.

## Installation
Within a particular ecosystem, there may be a common way of installing things, such as using Yarn, NuGet, or Homebrew. However, consider the possibility that whoever is reading your README is a novice and would like more guidance. Listing specific steps helps remove ambiguity and gets people to using your project as quickly as possible. If it only runs in a specific context like a particular programming language version or operating system or has dependencies that have to be installed manually, also add a Requirements subsection.

## Usage
Use examples liberally, and show the expected output if you can. It's helpful to have inline the smallest example of usage that you can demonstrate, while providing links to more sophisticated examples if they are too long to reasonably include in the README.

## Support
Tell people where they can go to for help. It can be any combination of an issue tracker, a chat room, an email address, etc.

## Roadmap
If you have ideas for releases in the future, it is a good idea to list them in the README.

## Contributing
State if you are open to contributions and what your requirements are for accepting them.

For people who want to make changes to your project, it's helpful to have some documentation on how to get started. Perhaps there is a script that they should run or some environment variables that they need to set. Make these steps explicit. These instructions could also be useful to your future self.

You can also document commands to lint the code or run tests. These steps help to ensure high code quality and reduce the likelihood that the changes inadvertently break something. Having instructions for running tests is especially helpful if it requires external setup, such as starting a Selenium server for testing in a browser.

## Authors and acknowledgment
Show your appreciation to those who have contributed to the project.

## License
For open source projects, say how it is licensed.

## Project status
If you have run out of energy or time for your project, put a note at the top of the README saying that development has slowed down or stopped completely. Someone may choose to fork your project or volunteer to step in as a maintainer or owner, allowing your project to keep going. You can also make an explicit request for maintainers.
