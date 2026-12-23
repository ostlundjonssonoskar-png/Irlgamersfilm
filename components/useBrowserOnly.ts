"use client";

import { use } from "react";
import { browser } from "react-dom";

export function useBrowserOnly() {
  use(browser());
}
