
// src/features/home/components/services/pieces/Piece3Outside.tsx

import { Abs, Root, Txt, box, v, HAIR, MONO, type PieceProps } from './kit'

type Piece3OutsideProps = PieceProps & {
  variant?: 'mockup' | 'image'
}

const executions = [
  { id: 'exec_1042', name: 'Order received', time: '12:42:08', status: 'success' },
  { id: 'exec_1043', name: 'Payment validated', time: '12:43:12', status: 'success' },
  { id: 'exec_1044', name: 'Notification failed', time: '12:44:31', status: 'error' },
]

const metrics = [
  { label: 'success', value: '128', color: 'primary' },
  { label: 'failed', value: '03', color: 'accent' },
  { label: 'success rate', value: '98.2%', color: 'text' },
]

const executionWindow = (
  <Abs
    data-part="window"
    data-window="executions"
    x={6}
    y={67}
    w={88}
    h={42}
    style={{
      ...box(v('panel'), v('border'), 1.2),
      overflow: 'hidden',
    }}
  >
    <Abs
      x={0}
      y={0}
      w={88}
      h={7.5}
      style={{
        background: v('inset'),
        borderBottom: `${HAIR} solid ${v('line')}`,
      }}
    />

    <Txt x={3} y={2.4} s={2.6} weight={500}>
      Recent executions
    </Txt>

    <Txt x={60} y={2.8} w={25} s={1.8} mono c="faint" align="right">
      last runs
    </Txt>

    {executions.map((execution, index) => (
      <div key={execution.id} data-row={index}>
        <Abs
          x={3}
          y={10 + index * 9.2}
          w={2.2}
          h={2.2}
          style={{
            ...box(
              v(execution.status === 'success' ? 'primary' : 'accent'),
              undefined,
              1.1,
            ),
          }}
        />

        <Txt x={7} y={10} s={2.1}>
          {execution.id}
        </Txt>

        <Txt x={7} y={14} s={1.7} mono c="faint">
          {execution.name}
        </Txt>

        <Txt x={54} y={11.5} w={30} s={1.9} mono c="soft" align="right">
          {execution.time}
        </Txt>

        {index < 2 && (
          <Abs
            x={3}
            y={18.2 + index * 9.2}
            w={82}
            h={0.2}
            style={{ background: v('line') }}
          />
        )}
      </div>
    ))}

    <Abs
      x={3}
      y={37.5}
      w={82}
      h={0.2}
      style={{ background: v('line') }}
    />

    <Txt x={3} y={40} s={1.7} mono c="faint">
      3 registros
    </Txt>
  </Abs>
)

export function Piece3Outside({
  className,
  variant = 'mockup',
}: Piece3OutsideProps) {
  if (variant === 'image') {
    return (
      <Root ratio="3/4" className={className} bg={v('surface')} piece={3} layer="outside">
        <img
          src="/uploads/api-integracao.webp"
          alt=""
          style={{
            display: 'block',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </Root>
    )
  }

  return (
    <Root
      ratio="3/4"
      className={className}
      bg={v('surface')}
      piece={3}
      layer="outside"
    >
      {/* Workflow header */}
      <Abs x={6} y={6} w={88} h={9}>
        <Txt x={0} y={0} s={2.1} c="muted">
          AUTOMATION / MONITOR
        </Txt>

        <Abs
          x={65}
          y={-1}
          w={23}
          h={5.5}
          style={{
            ...box(v('panel'), v('border'), 2.8),
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1cqw',
            fontFamily: MONO,
            fontSize: '1.8cqw',
            color: v('primary-text'),
          }}
        >
          <span
            style={{
              width: '1.1cqw',
              height: '1.1cqw',
              borderRadius: '50%',
              background: v('primary'),
            }}
          />
          ACTIVE
        </Abs>
      </Abs>

      {/* Workflow identity */}
      <Abs
        x={6}
        y={19}
        w={88}
        h={38}
        style={{
          ...box(v('panel'), v('border'), 1.2),
          padding: '3cqw',
        }}
      >
        <Txt x={3} y={4} s={3.2} weight={600}>
          Order Automation
        </Txt>

        <Txt x={3} y={10} s={1.8} mono c="faint">
          workflow_01 · production
        </Txt>

        <Abs
          x={3}
          y={17}
          w={82}
          h={0.2}
          style={{ background: v('line') }}
        />

        <Txt x={3} y={23} s={1.8} c="muted">
          last execution
        </Txt>

        <Txt x={82} y={23} s={2} mono c="primary-text" align="right">
          12:44:31
        </Txt>
      </Abs>

      {/* Metrics */}
      <Abs x={6} y={42} w={88} h={19}>
        {metrics.map((metric, index) => (
          <Abs
            key={metric.label}
            x={index * 30}
            y={0}
            w={27}
            h={19}
            style={{
              ...box(v('panel'), v('border'), 1),
              padding: '2cqw',
            }}
          >
            <Txt x={2} y={3} s={3.2} c={metric.color} weight={600}>
              {metric.value}
            </Txt>

            <Txt x={2} y={8} s={1.7} mono c="faint">
              {metric.label}
            </Txt>
          </Abs>
        ))}
      </Abs>

      {/* Executions */}
      {executionWindow}

      {/* Footer status */}
      <Abs x={6} y={115} w={88} h={10}>
        <Txt x={0} y={3} s={1.8} mono c="faint">
          average execution
        </Txt>

        <Txt x={88} y={3} s={2.2} mono c="primary-text" align="right">
          248 ms
        </Txt>

        <Abs
          x={0}
          y={6}
          w={88}
          h={1}
          style={{
            background: v('bar'),
            borderRadius: '1cqw',
          }}
        />

        <Abs
          x={0}
          y={6}
          w={36}
          h={1}
          style={{
            background: v('primary'),
            borderRadius: '1cqw',
          }}
        />
      </Abs>
    </Root>
  )
}
