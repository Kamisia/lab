export type HandshakeAction =
  | "wink"
  | "double blink"
  | "close your eyes"
  | "jump";

export function commands(code: number): HandshakeAction[] {
  const actions: HandshakeAction[] = [];

  if ((code & 0b00001) !== 0) actions.push("wink");
  if ((code & 0b00010) !== 0) actions.push("double blink");
  if ((code & 0b00100) !== 0) actions.push("close your eyes");
  if ((code & 0b01000) !== 0) actions.push("jump");

  if ((code & 0b10000) !== 0) actions.reverse();

  return actions;
}
