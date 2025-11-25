"use server"
import axios from "axios";
import { promises as fs } from "fs";
import path from "path";

export async function GET(req) {
  
  try {

    const { searchParams } = new URL(req.url);
    const route_id = searchParams.get("stop_id");

    const stopsFile = path.join(process.cwd(), "src", "data", "stops.txt");
    const stopsTimeFile = path.join(process.cwd(), "src", "data", "stop_times.txt");
    const kjlMonSatFile = path.join(process.cwd(), "src", "data", "kjlMonSat.txt");
    const kjlSunPubFile = path.join(process.cwd(), "src", "data", "kjlSunPub.txt");
    const lrtAmpangMonSunFile = path.join(process.cwd(), "src", "data", "lrtAmpangMonSun.txt");
    const lrtPetOpenMonSunFile = path.join(process.cwd(), "src", "data", "lrtPetOpenMonSun.txt");
    const lrtSubOpenMonSatFile = path.join(process.cwd(), "src", "data", "lrtSubOpenMonSat.txt");
    const lrtSubOpenSunFile = path.join(process.cwd(), "src", "data", "lrtSubOpenSun.txt");

    //content of file 
    const stopsContent = await fs.readFile(stopsFile, "utf8");
    const stopTimesContent = await fs.readFile(stopsTimeFile, "utf8");
    const kjlMonSatContent = await fs.readFile(kjlMonSatFile, "utf8");
    const kjlSunPubContent = await fs.readFile(kjlSunPubFile, "utf8");
    const lrtAmpangMonSunContent = await fs.readFile(lrtAmpangMonSunFile, "utf8");
    const lrtPetOpenMonSunContent = await fs.readFile(lrtPetOpenMonSunFile, "utf8");
    const lrtSubOpenMonSatContent = await fs.readFile(lrtSubOpenMonSatFile, "utf8");
    const lrtSubOpenSunContent = await fs.readFile(lrtSubOpenSunFile, "utf8");
    


    const stops = stopsContent
        .trim()
        .split("\n")
        .slice(1)
        .map(line => {
            const parts = line.split(',')

            return {
                stop_id: parts[0],
                stop_name: parts[1],
                stop_lat: parts[2],
                stop_lon: parts[3],
                route_id: parts[5],
                search: parts[9],
            }
        });
    const stopsTime = stopTimesContent
                        .trim()
                        .split("\n")
                        .splice(1)
                        .map(lines => {

                            const line = lines.split(",");

                            return {
                                stop_id: line[5],
                                route_id : line[0],
                                trip_id : line[2],
                                arrival_time : line[3],
                                departure_time : line[4],
                            }
                        });
    const stopsTimeByRoute = stopsTime.reduce((acc, item) => {
        if (!acc[item.stop_id]) acc[item.stop_id] = [];
        acc[item.stop_id].push(item);
        return acc;
    }, {});


    const mergedStops = stops.map(stop => {
        return {
            ...stop,
            times: stopsTimeByRoute[stop.stop_id] || []
        };
    });

    const findStops = route_id ? mergedStops.filter(s => s.route_id == route_id) : stops

    return Response.json(findStops, {status : 200})
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }
}