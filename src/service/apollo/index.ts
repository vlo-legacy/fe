import { ApolloClient, InMemoryCache, from } from '@apollo/client';
import { authLink, splitLink } from './links';

export const apolloClient = new ApolloClient({
  link: from([authLink, splitLink]),
  cache: new InMemoryCache()
});
