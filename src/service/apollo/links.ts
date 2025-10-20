import { ApolloLink, HttpLink } from '@apollo/client';
import { ServiceType } from './types';
import { getAuthenticator } from '@/utilities/localStorage';

const endpoints = [
  { type: 'infoGraph' as ServiceType, url: 'https://api6-vlo.osdev.cloud/info/graphql' },
  { type: 'userGraph' as ServiceType, url: 'https://api.truecaller.com/usergraph/graphql' },
  { type: 'searchGraph' as ServiceType, url: 'https://api.truecaller.com/searchgraph/graphql' },
  { type: 'notificationGraph' as ServiceType, url: 'https://api.truecaller.com/notificationgraph/graphql' },
  { type: 'cmsGraph' as ServiceType, url: 'https://api.truecaller.com/cmsgraph/graphql' },
  { type: 'reportGraph' as ServiceType, url: 'https://api.truecaller.com/reportgraph/graphql' }
];

function buildSplitLink(endpoints: { type: ServiceType; url: string }[]): ApolloLink {
  return endpoints.reduceRight(
    (acc, { type, url }) => {
      const link = new HttpLink({ uri: url });
      return ApolloLink.split((operation) => operation.getContext().clientName === type, link, acc);
    },
    new HttpLink({ uri: 'https://default-api.example.com/graphql' })
  );
}

const authLink = new ApolloLink((operation, forward) => {
  //   const userInfo = getUserInfo();
  //   const identityId = userInfo?.id || '';
  const token = getAuthenticator();

  operation.setContext({
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return forward(operation);
});

const splitLink = buildSplitLink(endpoints);

export { authLink, splitLink };
