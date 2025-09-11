import { Guid } from "guid-typescript";

export function createGuidId(): string {
  return Guid.create().toString().replace(/-/g, "");
}