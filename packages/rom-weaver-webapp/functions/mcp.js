// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { handleMcpRequest } from "../src/webapp/mcp-server.mjs";

export const onRequest = ({ request }) => handleMcpRequest(request);
