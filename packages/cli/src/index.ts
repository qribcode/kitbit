#!/usr/bin/env node
import { add } from "./commands/add.js";
import { eject } from "./commands/eject.js";
import { info } from "./commands/info.js";
import { publish } from "./commands/publish.js";
import { search } from "./commands/search.js";

type Command = (args: string[]) => number;

const commands: Record<string, Command> = { search, info, add, publish, eject };

const help = `kitbit - components by tag, for agents and people.

Usage: kitbit <command> [args]

Commands:
  search <words>              Find components by plain words
  info <@publisher/component> Show the manifest and trust fields of a component
  add <@publisher/component>  Add a component to the project
  publish                     Publish the component in the current folder
  eject <@publisher/component> Copy a component into the project and remove its tag

Options:
  -h, --help                  Show this help

Status: early skeleton. The commands are stubs. See SPEC.md.`;

const [name, ...args] = process.argv.slice(2);

if (!name || name === "-h" || name === "--help") {
  console.log(help);
  process.exit(0);
}

const command = commands[name];

if (!command) {
  console.error(`kitbit: unknown command "${name}"\n`);
  console.error(help);
  process.exit(1);
}

process.exit(command(args));
