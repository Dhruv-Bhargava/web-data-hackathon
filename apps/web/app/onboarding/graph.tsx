import type { CSSProperties } from "react";

type Node = { id: string; type: string; label: string; x: number; y: number };

const goalSlots = [[16, 22], [49, 13], [83, 22], [84, 49], [83, 83], [49, 88], [16, 83]];
const center = { x: 50, y: 50 };

export function SetupGraph({ name, affiliation, role, purposes }: {
  name?: string; affiliation?: string; role?: string; purposes: string[];
}) {
  const nodes: Node[] = purposes.map((label, index) => {
    const [x, y] = goalSlots[index % goalSlots.length];
    return { id: label, type: "Purpose", label, x, y };
  });
  if (affiliation) nodes.push({ id: "affiliation", type: "Affiliation", label: affiliation, x: 16, y: 51 });
  if (role) nodes.push({ id: "role", type: "Role", label: role, x: 66, y: 67 });

  function nodeStyle(x: number, y: number): CSSProperties {
    return { "--node-x": `${x}%`, "--node-y": `${y}%` } as CSSProperties;
  }

  return (
    <figure className="setup-graph">
      <figcaption><span className="status-dot" /> Your NODE0 network</figcaption>
      <div className="graph-stage" aria-hidden="true">
        <div className="graph-field">
          <div className="graph-orbit graph-orbit-inner" />
          <div className="graph-orbit graph-orbit-outer" />
          <svg className="graph-edges" viewBox="0 0 100 100" preserveAspectRatio="none">
            {nodes.map((node) => (
              <path key={node.id} pathLength={1} d={`M ${center.x} ${center.y} Q ${(center.x + node.x) / 2} ${(center.y + node.y) / 2 - 6} ${node.x} ${node.y}`} />
            ))}
          </svg>
          {nodes.map((node) => (
            <div className={`graph-node node-${node.type.toLowerCase()}`} key={`${node.id}:${node.label}`} style={nodeStyle(node.x, node.y)}>
              <small>{node.type}</small><span>{node.label}</span>
            </div>
          ))}
          <div className="graph-node node-center" key={name} style={nodeStyle(center.x, center.y)}>
            <small>Profile</small><span>{name || "You"}</span>
          </div>
        </div>
      </div>
      {nodes.length > 0 && <details className="graph-details">
        <summary>View network details</summary>
        <dl>
          <div><dt>Profile</dt><dd>{name || "You"}</dd></div>
          {nodes.map((node) => (
            <div key={node.id}><dt>{node.type}</dt><dd>{node.label}</dd></div>
          ))}
        </dl>
      </details>}
    </figure>
  );
}
