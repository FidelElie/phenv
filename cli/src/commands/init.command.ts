import { command, boolean, type TypeOf } from "@drizzle-team/brocli";

export const initCommandOptions = {
  shell: boolean().alias("s").desc("Add push to shell only config command").default(false),
  ts: boolean("ts").desc("Add ts file with minimal define config export").default(false),
  useTsConfig: boolean("use-ts-config")
    .desc("Use ts configuration option instead of the toml file")
    .default(false),
  git: boolean().alias("g").desc("Quickly scaffold git ignore rules").default(false),
};

export type InitCommandOptions = TypeOf<typeof initCommandOptions>;

export const handleInitCommand = async (args: InitCommandOptions) => {
  console.log(args);
};

export const initCommand = command({
  name: "init",
  desc: "Initialise phenv in current directory",
  options: initCommandOptions,
  handler: handleInitCommand,
});
