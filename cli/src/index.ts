#!/usr/bin/env node
import packageJSON from "../package.json" with { type: "json" };

import { run } from "@drizzle-team/brocli";

import { initCommand } from "./commands/init.command.js";

run([initCommand], {
  name: packageJSON.name,
  version: packageJSON.version,
  description: packageJSON.description,
});
