import type { CSSProperties } from "react";

type Node = { id: string; type: string; label: string; x: number; y: number };

const goalSlots = [[15, 21], [40, 14], [72, 15], [84, 42], [76, 83], [51, 88], [20, 85]];
const center = { x: 49, y: 50 };

export function SetupGraph({ name, affiliation, role, purposes }: {
  name?: string; affiliation?: string; role?: string; purposes: string[];
}) {
  const nodes: Node[] = purposes.map((label, index) => {
    const [x, y] = goalSlots[index];
    return { id: label, type: "Purpose", label, x, y };
  });
  if (affiliation) nodes.push({ id: "affiliation", type: "Affiliation", label: affiliation, x: 16, y: 56 });
  if (role) nodes.push({ id: "role", type: "Role", label: role, x: 76, y: 64 });

  function nodeStyle(x: number, y: number): CSSProperties {
    return { left: `${x}%`, top: `${y}%` };
  }

  return (
    <figure className="setup-graph" aria-label="Visual preview of your setup">
      <figcaption>Your NODE0 network</figcaption>
      <div className="graph-field" aria-hidden="true">
        <svg className="graph-edges" viewBox="0 0 100 100" preserveAspectRatio="none">
          {nodes.map((node) => (
            <path key={node.id} pathLength={1} d={`M ${center.x} ${center.y} Q ${(center.x + node.x) / 2} ${(center.y + node.y) / 2 - 6} ${node.x} ${node.y}`} />
          ))}
        </svg>
        {nodes.map((node) => (
          <div className={`graph-node node-${node.type.toLowerCase()}`} key={node.id} style={nodeStyle(node.x, node.y)}>
            <small>{node.type}</small><span key={node.label}>{node.label}</span>
          </div>
        ))}
        <div className="graph-node node-center" style={nodeStyle(center.x, center.y)}>
          <small>Profile</small><span key={name}>{name || "You"}</span>
        </div>
      </div>
    </figure>
  );
}
