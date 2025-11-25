import { filter } from "framer-motion/client";
import { promises as fs } from "fs";
import path from "path";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("query");

  try {
    console.log("query : ", query)
    // Load both files
    const routesFile = path.join(process.cwd(), "src", "data", "routes.txt");
    const stopsFile = path.join(process.cwd(), "src", "data", "stops.txt");

    const routesContent = await fs.readFile(routesFile, "utf8");
    const stopsContent = await fs.readFile(stopsFile, "utf8");

    // Parse routes
    const routes = routesContent
      .trim()
      .split("\n")
      .slice(1)
      .map(line => {
        const parts = line.split(",");

        return {
          id: parts[0],
          long_name: parts[3],
          short_name: parts[2],
          route_color: parts[6],
          category: parts[8],
        };
      });
    // Parse stops
    const stops = stopsContent
      .trim()
      .split("\n")
      .slice(1)
      .map(line => {
        const parts = line.split(",");
        return {
          id: parts[0],
          route_id: parts[5],
          stop_name: parts[9]
        };
      });

    if(query === "all"){
      console.log("routess: ", routes)
      return Response.json(routes, { status: 200 });
    }

    // Filter stops by query
    const filteredStops = query
      ? stops.filter(s => s.stop_name.toLowerCase().includes(query.toLowerCase()))
      : stops;

    // Extract stop IDs
    const stopIds = filteredStops.map(s => s.route_id);
    // Filter routes whose ID matches stop IDs
    const filteredRoutes = query
      ? routes.filter(r => stopIds.includes(r.id))
      : routes;

    return Response.json(filteredRoutes, { status: 200 });

  } catch (error) {
    console.error("File read error:", error);
    return new Response("Failed to read file", { status: 500 });
  }
}
