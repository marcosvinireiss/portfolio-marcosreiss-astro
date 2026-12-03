
// src/components/.../Piece3Inside.tsx
import { DotGrid, Head, Root, St, Svg, v, type PieceProps } from './kit'

const nodes = [
  { id: 'webhook', label: 'Webhook', sub: 'POST /orders', x: 7, y: 21, color: 'primary' },
  { id: 'http', label: 'HTTP Request', sub: 'GET /api/orders', x: 37, y: 21, color: 'primary' },
  { id: 'if', label: 'IF', sub: 'status == paid', x: 67, y: 21, color: 'accent' },
  { id: 'database', label: 'Database', sub: 'save order', x: 37, y: 65, color: 'primary' },
  { id: 'notify', label: 'Notification', sub: 'send alert', x: 67, y: 65, color: 'accent' },
]

export function Piece3Inside({ className }: PieceProps) {
  const H = 400 / 3

  return (
    <Root ratio="3/4" className={className} bg={v('inset')} piece={3} layer="inside">
      <Svg H={H}>
        <DotGrid H={H} />

        <St x={6} y={10} s={2}>
          workflow · order automation
        </St>

        <St x={94} y={10} s={1.8} anchor="end" fill="primary-text">
          ACTIVE
        </St>

        {/* Connections */}
        <g data-part="connections" fill="none">
          <path
            d="M35 29.5 H37"
            stroke={v('primary')}
            strokeWidth="1.2"
          />
          <path
            d="M65 29.5 H67"
            stroke={v('primary')}
            strokeWidth="1.2"
          />

          {/* IF true -> database */}
          <path
            d="M82 39 V49 H51 V65"
            stroke={v('primary')}
            strokeWidth="1"
          />

          {/* IF false -> notification */}
          <path
            d="M82 39 V65"
            stroke={v('accent')}
            strokeWidth="1"
            strokeDasharray="1.5 1.2"
          />

          <Head x={37} y={29.5} dir="r" />
          <Head x={67} y={29.5} dir="r" />
          <Head x={51} y={65} dir="d" />
          <Head x={82} y={65} dir="d" fill="accent" />
        </g>

        {/* Branch labels */}
        <St x={54} y={47} s={1.7} fill="primary-text">
          true
        </St>
        <St x={85} y={49} s={1.7} fill="accent">
          false
        </St>

        {/* Workflow nodes */}
        {nodes.map((node, index) => (
          <g
            key={node.id}
            data-node={node.id}
            data-state={index < 3 ? 'success' : 'pending'}
          >
            <rect
              x={node.x}
              y={node.y}
              width="28"
              height="18"
              rx="1.2"
              fill={v('panel')}
              stroke={v(index === 2 || index === 4 ? 'accent' : 'border')}
              strokeWidth="1"
            />

            {/* Execution indicator */}
            <circle
              cx={node.x + 3}
              cy={node.y + 3.2}
              r="1"
              fill={v(index < 3 ? 'primary' : 'faint')}
            />

            <St
              x={node.x + 14}
              y={node.y + 8}
              anchor="middle"
              s={node.id === 'notify' ? 1.8 : 2.2}
              fill="text"
            >
              {node.label}
            </St>

            <St
              x={node.x + 14}
              y={node.y + 13}
              anchor="middle"
              s={1.55}
              fill="faint"
            >
              {node.sub}
            </St>
          </g>
        ))}

        {/* Execution data */}
        <St x={6} y={94} s={1.8} fill="faint">
          execution payload
        </St>

        <rect
          x="6"
          y="98"
          width="88"
          height="23"
          rx="1.2"
          fill={v('panel')}
          stroke={v('border')}
          strokeWidth="1"
        />

        {[
          '{ "order_id": 1042,',
          '  "status": "paid",',
          '  "total": 890.00 }',
        ].map((line, index) => (
          <St
            key={index}
            x={9}
            y={104 + index * 5.5}
            s={2}
            fill={index === 1 ? 'primary-text' : 'soft'}
          >
            {line.replace(/ /g, '\u00a0')}
          </St>
        ))}

        {/* Metadata */}
        <St x={6} y={129} s={1.8} fill="muted">
          execution time
        </St>

        <St x={94} y={129} s={2} fill="primary-text" anchor="end">
          248 ms
        </St>

        <rect
          x="6"
          y="132"
          width="88"
          height="1.2"
          rx="0.6"
          fill={v('bar')}
        />

        <rect
          x="6"
          y="132"
          width="29"
          height="1.2"
          rx="0.6"
          fill={v('primary')}
        />
      </Svg>
    </Root>
  )
}
