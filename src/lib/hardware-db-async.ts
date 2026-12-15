"use client";

import { useState, useEffect } from "react";
import type { CpuEntry, GpuEntry } from "@/types/hardware";

interface HardwareDb {
  CPU_DB: CpuEntry[];
  GPU_DB: GpuEntry[];
  getAllCpuNames: () => string[];
  getAllGpuNames: () => string[];
  searchCpu: (query: string) => CpuEntry[];
  searchGpu: (query: string) => GpuEntry[];
  getCpuByName: (name: string) => CpuEntry | undefined;
  getGpuByName: (name: string) => GpuEntry | undefined;
  getCpuTier: (cpuName: string) => "entry" | "mid" | "high" | "enthusiast" | "unknown";
  getGpuTier: (gpuName: string) => "entry" | "mid" | "high" | "enthusiast" | "unknown";
  getCpuBottleneckFactor: (cpuName: string, gpuName: string) => number;
  getRamFactor: (ramString: string) => number;
  getPsuHeadroom: (psuString: string, cpuTdp: number, gpuTdp: number) => { sufficient: boolean; headroom: number };
}

let hardwareDbPromise: Promise<HardwareDb> | null = null;

function loadHardwareDb(): Promise<HardwareDb> {
  if (!hardwareDbPromise) {
    hardwareDbPromise = import("./hardware-db").then((mod) => ({
      CPU_DB: mod.CPU_DB,
      GPU_DB: mod.GPU_DB,
      getAllCpuNames: mod.getAllCpuNames,
      getAllGpuNames: mod.getAllGpuNames,
      searchCpu: mod.searchCpu,
      searchGpu: mod.searchGpu,
      getCpuByName: mod.getCpuByName,
      getGpuByName: mod.getGpuByName,
      getCpuTier: mod.getCpuTier,
      getGpuTier: mod.getGpuTier,
      getCpuBottleneckFactor: mod.getCpuBottleneckFactor,
      getRamFactor: mod.getRamFactor,
      getPsuHeadroom: mod.getPsuHeadroom,
    }));
  }
  return hardwareDbPromise;
}

/**
 * Hook to load hardware database asynchronously (code-split)
 * Returns null while loading, then the database API
 */
export function useHardwareDb() {
  const [db, setDb] = useState<HardwareDb | null>(null);

  useEffect(() => {
    let mounted = true;
    loadHardwareDb().then((db) => {
      if (mounted) setDb(db);
    });
    return () => {
      mounted = false;
    };
  }, []);

  return db;
}

/**
 * Preload the hardware database (call early to start loading)
 */
export function preloadHardwareDb() {
  loadHardwareDb();
}