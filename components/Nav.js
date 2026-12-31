'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
export default function Nav(){const path=usePathname();
 return <nav>{[['/','Journey'],['/missions','Missions'],['/observatory','Observatory']].map(([h,t])=>
  <Link key={h} href={h} aria-current={path===h?'page':undefined}>{t}</Link>)}</nav>;}
