import { renderToString } from 'react-dom/server';
import PremiumHome from './PremiumHome';
import StaticPage from './StaticPage';
import { pages } from './pages';

export function renderHome(){return renderToString(<PremiumHome/>);}
export function renderPages(){return pages.map(page=>({path:page.path,title:page.seo+' | CONTAPROH',description:page.description,html:renderToString(<StaticPage page={page}/>)}));}
