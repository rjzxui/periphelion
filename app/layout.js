import '@fontsource/instrument-serif';
import '@fontsource-variable/space-grotesk';
import Nav from '../components/Nav';
import 'lenis/dist/lenis.css';
import './globals.css';
export const metadata={title:'Perihelion: a flight through the solar system',description:'Fly from the Sun to Neptune in one continuous 3D journey.'};
export default function Layout({children}){return <html lang="en"><body><Nav/>{children}</body></html>;}
