import { MCPIntegration } from '@zapier/mcp-integration';

import packageJson from '../package.json' with { type: 'json' };

export default new MCPIntegration({
  name: packageJson.name,
  version: packageJson.version,
  serverUrl: 'https://mcp.flightqueue.com/mcp',
  transport: 'streamable',
  auth: {
    type: 'oauth',
  },
});
