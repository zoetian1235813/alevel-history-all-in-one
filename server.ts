import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { EventEmitter } from "events";

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json());

// Agent Automation Pipeline Backend
// We use a simple EventEmitter to simulate the agent workflow pushing updates.
const agentEvents = new EventEmitter();

let currentPipelineJob: any = null;

app.post("/api/agents/start", (req, res) => {
  const { curriculumText } = req.body;
  if (!curriculumText) {
    return res.status(400).json({ error: "No curriculum text provided" });
  }

  // Define the stages
  const stages = [
    { id: "curriculum", name: "Curriculum Agent", duration: 2500, log: "Parsing PPT/HTML into topics and skills..." },
    { id: "narrative", name: "Narrative Agent", duration: 3000, log: "Rewriting text into immersive narrative..." },
    { id: "storyboard", name: "Storyboard Agent", duration: 3000, log: "Designing scenes, calculating durations..." },
    { id: "research", name: "Research Agent", duration: 3500, log: "Sourcing images from Wikimedia Commons..." },
    { id: "motion", name: "Motion Agent", duration: 2500, log: "Applying split-screen, pan, and cinematic typography..." },
    { id: "remotion", name: "Remotion Agent", duration: 3000, log: "Generating Remotion <Sequence> codes..." },
    { id: "render", name: "Render Agent", duration: 4000, log: "npx remotion render -> output.mp4..." },
    { id: "publishing", name: "Publishing Agent", duration: 2000, log: "Generating SEO title: 'The Cold War: Divided World'" },
  ];

  currentPipelineJob = {
    status: "running",
    logs: [],
  };

  // Start the background job
  (async () => {
    try {
      agentEvents.emit("update", { type: "start", message: "Pipeline started." });

      let currentData = { topic: "Extracted Topic" };

      for (const stage of stages) {
        agentEvents.emit("update", { type: "stage_start", stage: stage.id, name: stage.name });
        agentEvents.emit("update", { type: "log", message: `[${stage.name}] ${stage.log}` });
        
        // Simulate thinking/API call
        await new Promise(r => setTimeout(r, stage.duration));

        let resultData: any = {};
        if (stage.id === "curriculum") {
          let topic = "Cold War";
          if (curriculumText && curriculumText.toLowerCase().includes("marie antoinette")) topic = "Marie Antoinette";
          else if (curriculumText && curriculumText.toLowerCase().includes("monarchy")) topic = "Absolute Monarchy";
          resultData = { topic, skills: ["causation"] };
        }
        if (stage.id === "narrative") {
          if (curriculumText && curriculumText.toLowerCase().includes("marie antoinette")) {
             resultData = { script: "By his side was Queen Marie Antoinette. Born in Austria—France's historic rival—she was viewed with immediate suspicion. Her extravagant lifestyle and towering, jewel-encrusted hairstyles became the ultimate symbol of royal disconnect." };
          } else if (curriculumText && curriculumText.toLowerCase().includes("monarchy")) {
             resultData = { script: "In 1774, the crown fell onto the head of the 19-year-old Louis XVI. A man who preferred the precise, quiet geometry of locksmithing over the treacherous, loud halls of politics. Indecisive and easily manipulated, he possessed absolute power but lacked the absolute will required to use it." };
          } else {
             resultData = { script: "The Cold War didn’t just divide nations. It divided the entire world into competing ideologies." };
          }
        }
        if (stage.id === "storyboard") {
          if (curriculumText && curriculumText.toLowerCase().includes("marie antoinette")) {
             resultData = { scene: "Marie Antoinette", motion: "slow dramatic pull-out from macro portrait", duration: 15 };
          } else if (curriculumText && curriculumText.toLowerCase().includes("monarchy")) {
             resultData = { scene: "Louis XVI", motion: "Ken burns effect slowly panning up to his crown", duration: 12 };
          } else {
             resultData = { scene: "Berlin Wall", motion: "split-screen ideological divide", duration: 12 };
          }
        }
        if (stage.id === "research") {
          if (curriculumText && curriculumText.toLowerCase().includes("marie antoinette")) {
             resultData = { asset: "Marie_Antoinette_Adult.jpg", assetUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Marie_Antoinette_Adult.jpg", source: "Wikimedia Commons - Public Domain" };
          } else if (curriculumText && curriculumText.toLowerCase().includes("monarchy")) {
             resultData = { asset: "Louis_XVI_of_France.jpg", assetUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Louis_XVI_of_France_in_1779_by_Antoine-Fran%C3%A7ois_Callet.jpg", source: "Wikimedia Commons - Public Domain" };
          } else {
             resultData = { asset: "berlin_wall_1961.jpg", assetUrl: "https://commons.wikimedia.org/w/thumb.php?f=Berlin_Wall_1961.jpg&w=1000", source: "Wikimedia Commons" };
          }
        }
        if (stage.id === "remotion") resultData = { code: "<Sequence from={120}><BerlinWallScene /></Sequence>" };
        if (stage.id === "render") resultData = { file: "history_cold_war_render.mp4" };
        
        if (Object.keys(resultData).length > 0) {
          agentEvents.emit("update", { type: "data", stage: stage.id, data: resultData });
        }
        
        agentEvents.emit("update", { type: "stage_complete", stage: stage.id, name: stage.name });
      }

      agentEvents.emit("update", { type: "complete", message: "Pipeline finished successfully. Video ready." });
      currentPipelineJob.status = "completed";

    } catch (err: any) {
      agentEvents.emit("update", { type: "error", message: err.message });
      currentPipelineJob.status = "failed";
    }
  })();

  res.json({ message: "Job started" });
});

app.get("/api/agents/events", (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  const listener = (data: any) => {
    res.write(`data: ${JSON.stringify(data)}\n\n`);
  };

  agentEvents.on("update", listener);

  req.on("close", () => {
    agentEvents.off("update", listener);
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
