import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client';
import awsExports from './aws-exports';

// This grabs the base URL from your Amplify config
const apiEndpoint = awsExports.aws_cloud_logic_custom[0].endpoint;

const client = new ApolloClient({
    // We combine the base URL and /graphql manually
    link: createHttpLink({ uri: apiEndpoint + '/graphql' }),
    cache: new InMemoryCache(),
});

export default client;