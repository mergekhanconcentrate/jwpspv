// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { discoveryResponse } from "../../src/webapp/mcp-server.mjs";

export const onRequestGet = ({ request }) => discoveryResponse(request, "card");
