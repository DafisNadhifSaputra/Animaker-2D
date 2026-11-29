import type {ReactNode} from 'react';
import {Label, Trace, color} from './stage';

export type MapPaths = {land: string[]; rivers?: string[]};

export function MapPlate({id, x, y, data, children}: {
  id: string; x: number; y: number; data: MapPaths; children?: ReactNode;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs><clipPath id={id}><rect x="70" y="55" width="552" height="676" rx="26" /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        <rect x="70" y="55" width="552" height="676" fill={color.ocean} />
        {data.land.map((d, i) => <path key={i} d={d} fill="#e3c18d" fillRule="evenodd" stroke="#f7d4a2" strokeWidth="4" />)}
        <path d="M162 55v676M254 55v676M346 55v676M438 55v676M530 55v676M70 160h552M70 264h552M70 368h552M70 472h552M70 576h552M70 680h552"
          fill="none" stroke={color.ink} strokeWidth="1.8" opacity="0.16" />
        {data.rivers?.map((d, i) => <Trace key={i} d={d} fill={color.ocean} width={4.5} />)}
        {children}
      </g>
      <rect x="70" y="55" width="552" height="676" rx="26" fill="none" stroke="#f9e0b2" strokeWidth="3" opacity="0.68" />
    </g>
  );
}

export function Compass({x, y}: {x: number; y: number}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0-28 13 9 0 3-13 9Z" fill={color.ink} />
      <Label x={0} y={-40} size={20} anchor="middle" strong>U</Label>
    </g>
  );
}
