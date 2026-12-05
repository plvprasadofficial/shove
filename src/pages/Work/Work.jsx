import { useState } from 'react';
import VideoCard from '../../components/VideoCard/VideoCard.jsx';
import Button from '../../components/Button/Button.jsx';
import { categories, portfolio } from '../../data/portfolio.js';
import usePageMeta from '../../hooks/usePageMeta.js';
import './Work.css';
export default function Work() {
 usePageMeta('Work');
 const [active,setActive]=useState('ALL');
 const filteredItems=active==='ALL'?portfolio:portfolio.filter(item=>item.category===active);
 const pageSize=18;
 const [page,setPage]=useState(1);
 const pageCount=Math.max(1,Math.ceil(filteredItems.length/pageSize));
 const items=filteredItems.slice((page-1)*pageSize,page*pageSize);
 const changeCategory=category=>{setActive(category);setPage(1);};
 return <section className="section work-gallery"><div className="container"><div className="filter-row" role="group" aria-label="Filter work by category">{categories.map(category=><button key={category} className={active===category?'selected':''} onClick={()=>changeCategory(category)} aria-pressed={active===category}>{category}<span>{category==='ALL'?portfolio.length:portfolio.filter(item=>item.category===category).length}</span></button>)}</div><div className="work-card-grid">{items.map(item=><VideoCard item={item} key={item.id}/>)}</div><nav className="work-pagination" aria-label="Work pages"><button type="button" onClick={()=>setPage(current=>Math.max(1,current-1))} disabled={page===1}>← PREVIOUS</button><span>PAGE {page} OF {pageCount}</span><button type="button" onClick={()=>setPage(current=>Math.min(pageCount,current+1))} disabled={page===pageCount}>NEXT →</button></nav><p className="placeholder-note">All items are demonstration placeholders, not completed client projects.</p></div></section>;
}
