import {useEffect,useState} from "react";
import {getSupabaseClient} from "@/lib/supabase-client";
type Review={id:string;display_name:string;product:string;rating:number;body:string;city:string;district:string;neighborhood:string;published:boolean;created_at:string};
export function AdminReviews(){
  const [rows,setRows]=useState<Review[]>([]);
  const [notice,setNotice]=useState("");
  const [busy,setBusy]=useState(false);
  const [page,setPage]=useState(0);
  const [more,setMore]=useState(false);
  useEffect(()=>{
    const db=getSupabaseClient();if(!db)return;
    let active=true;
    db.from("site_reviews").select("*").order("created_at",{ascending:false}).order("id",{ascending:false}).range(page*30,page*30+30).then(({data,error})=>{
      if(!active)return;
      if(error){setNotice("Yorumlar yüklenemedi. SQL kurulumunu kontrol edin.");setRows([]);setMore(false);return;}
      setRows((data??[]).slice(0,30) as Review[]);setMore((data??[]).length>30);
    },()=>{if(active)setNotice("Bağlantı hatası.");});
    return()=>{active=false;};
  },[page]);
  async function toggle(r:Review){
    const db=getSupabaseClient();if(!db||busy)return;
    setBusy(true);setNotice("");
    try{const {data,error}=await db.from("site_reviews").update({published:!r.published}).eq("id",r.id).select("id").single();
      if(error||!data){setNotice("İşlem başarısız.");return;}
      setRows(old=>old.map(x=>x.id===r.id?{...x,published:!r.published}:x));setNotice("Yorum güncellendi.");
    }catch{setNotice("Bağlantı hatası.");}finally{setBusy(false);}
  }
  return <section className="space-y-5"><h1 className="font-serif text-4xl text-[#e7dac9]">Ziyaretçi Yorumları</h1><p className="text-sm text-[#aaa]">Yorumlar doğrudan yayınlanır. Spam, hakaret ve kişisel bilgi içeren yorumları gizleyin; olumsuz değerlendirmeleri yalnızca düşük puan nedeniyle gizlemeyin.</p>
    {notice&&<p role="status">{notice}</p>}{rows.length===0&&<p>Bu sayfada yorum yok.</p>}
    {rows.map(r=><article className="nil-admin-surface space-y-2 p-4" key={r.id}><div className="flex flex-wrap justify-between"><strong>{r.display_name} · {r.product}</strong><span className="text-[#e3bd81]">{"★".repeat(r.rating)}{"☆".repeat(5-r.rating)}</span></div><p className="text-xs text-[#aaa]">{[r.city,r.district,r.neighborhood].filter(Boolean).join(" / ")} · {new Date(r.created_at).toLocaleDateString("tr-TR")}</p><p className="whitespace-pre-wrap break-words">{r.body}</p><button disabled={busy} className="rounded border border-white/20 px-3 py-2 text-sm" onClick={()=>void toggle(r)}>{r.published?"Yayında · Gizle":"Gizli · Yayınla"}</button></article>)}
    <div className="flex gap-3"><button disabled={page===0||busy} onClick={()=>setPage(p=>p-1)}>Önceki</button><button disabled={!more||busy} onClick={()=>setPage(p=>p+1)}>Sonraki</button></div></section>;
}
