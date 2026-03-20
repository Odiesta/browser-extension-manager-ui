import express, { Application, Router } from "express";
import { Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";

const router: Router = express.Router();

// Mock Database
const extensions = [
  {
    id: uuidv4(),
    logo: "./assets/images/logo-devlens.svg",
    name: "DevLens",
    description:
      "Quickly inspect page layouts and visualize element boundaries.",
    isActive: true,
  },
  {
    id: uuidv4(),
    logo: "./assets/images/logo-style-spy.svg",
    name: "StyleSpy",
    description: "Instantly analyze and copy CSS from any webpage element.",
    isActive: true,
  },
  {
    id: uuidv4(),
    logo: "./assets/images/logo-speed-boost.svg",
    name: "SpeedBoost",
    description: "Optimizes browser resource usage to accelerate page loading.",
    isActive: false,
  },
  {
    id: uuidv4(),
    logo: "./assets/images/logo-json-wizard.svg",
    name: "JSONWizard",
    description:
      "Formats, validates, and prettifies JSON responses in-browser.",
    isActive: true,
  },
  {
    id: uuidv4(),
    logo: "./assets/images/logo-tab-master-pro.svg",
    name: "TabMaster Pro",
    description: "Organizes browser tabs into groups and sessions.",
    isActive: true,
  },
  {
    id: uuidv4(),
    logo: "./assets/images/logo-viewport-buddy.svg",
    name: "ViewportBuddy",
    description:
      "Simulates various screen resolutions directly within the browser.",
    isActive: false,
  },
  {
    id: uuidv4(),
    logo: "./assets/images/logo-markup-notes.svg",
    name: "Markup Notes",
    description:
      "Enables annotation and notes directly onto webpages for collaborative debugging.",
    isActive: true,
  },
  {
    id: uuidv4(),
    logo: "./assets/images/logo-grid-guides.svg",
    name: "GridGuides",
    description:
      "Overlay customizable grids and alignment guides on any webpage.",
    isActive: false,
  },
  {
    id: uuidv4(),
    logo: "./assets/images/logo-palette-picker.svg",
    name: "Palette Picker",
    description: "Instantly extracts color palettes from any webpage.",
    isActive: true,
  },
  {
    id: uuidv4(),
    logo: "./assets/images/logo-link-checker.svg",
    name: "LinkChecker",
    description: "Scans and highlights broken links on any page.",
    isActive: true,
  },
  {
    id: uuidv4(),
    logo: "./assets/images/logo-dom-snapshot.svg",
    name: "DOM Snapshot",
    description: "Capture and export DOM structures quickly.",
    isActive: false,
  },
  {
    id: uuidv4(),
    logo: "./assets/images/logo-console-plus.svg",
    name: "ConsolePlus",
    description:
      "Enhanced developer console with advanced filtering and logging.",
    isActive: true,
  },
];

router.get("/", (req: Request, res: Response) => {
  res.send(extensions);
});

router.post("/", (req: Request, res: Response) => {
  try {
    const extension = req.body;

    // Validate request body
    if (!extension) {
      return res.status(400).json({ error: "Request body is required" });
    }

    if (!extension.name) {
      return res.status(400).json({ error: "Extension name is required" });
    }

    // Add the new extension with an ID
    const newExtension = { ...extension, id: uuidv4() };
    extensions.push(newExtension);

    res.status(201).json({
      message: `${extension.name} has been added to the database`,
      extension: newExtension,
    });
  } catch (error) {
    console.error("Error adding extension:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  const foundExtension = extensions.find((ext) => ext.id === id);

  if (!foundExtension) {
    return res.status(404).json({ error: "Extension not found" });
  }

  res.send(foundExtension);
});

router.delete("/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  const index = extensions.findIndex((ext) => ext.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Extension not found" });
  }

  extensions.filter((ext) => ext.id !== id);
  res.json({ message: "Extension deleted successfully" });
});

router.patch("/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  const { logo, name, description, isActive } = req.body;
  const extension = extensions.find((ext) => ext.id === id);

  if (!extension) {
    return res.status(404).json({ error: "Extension not found" });
  }

  if (isActive) {
    if (typeof isActive !== "boolean") {
      return res.status(400).json({ error: "isActive must be a boolean" });
    }
    extension.isActive = isActive;
  }

  if (logo) extension.logo = logo;
  if (name) extension.name = name;
  if (description) extension.description = description;

  res.json({ message: "Extension status updated successfully", extension });
});

export default router;
