import { useEffect, useState, type FormEvent } from "react";
import { MessageCircle, Pencil, Send, Star, MapPin } from "lucide-react";
import heroImage from "@/assets/nil-hero.jpg";
import { getSupabaseClient } from "@/lib/supabase-client";
type Review = { id:string; display_name:string; product:string; rating:number; body:string; city:string; district:string; neighborhood:string; created_at:string };
const field="nil-review-page__field";
const products=["TV ünitesi","Dolap sistemi","Masa","Sandalye","Konsol","Özel üretim","Diğer"];
export function ReviewsMarquee() {
  const [reviews,setReviews]=useState<Review[]>([]);
  const [ready,setReady]=useState(false);
  const [failed,setFailed]=useState(false);
  const [open,setOpen]=useState(false);
  const [rating,setRating]=useState(0);
  const [notice,setNotice]=useState("");
  const [busy,setBusy]=useState(false);
  const [more,setMore]=useState(false);
  const [loadingMore,setLoadingMore]=useState(false);
  useEffect(()=>{
    const db=getSupabaseClient();
    if(!db){setFailed(true);return;}
    let active=true;
    db.rpc("list_site_reviews",{p_offset:0}).then(({data,error})=>{
      if(!active)return;
      if(error){setFailed(true);return;}
      setReviews((data??[]) as Review[]);setMore((data??[]).length===30);setReady(true);
    },()=>{if(active)setFailed(true);});
    return()=>{active=false;};
  },[]);
  async function loadMore(){
    const db=getSupabaseClient();if(!db||loadingMore)return;
    setLoadingMore(true);
    try{const {data,error}=await db.rpc("list_site_reviews",{p_offset:reviews.length});
      if(error){setNotice("Yorumlar yüklenemedi.");return;}
      const next=(data??[]) as Review[];
      setReviews(old=>[...old,...next.filter(x=>!old.some(r=>r.id===x.id))]);setMore(next.length===30);
    }catch{setNotice("Yorumlar yüklenemedi.");}finally{setLoadingMore(false);}
  }
  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();if(busy||!ready)return;
    const form=e.currentTarget;const data=new FormData(form);const get=(key:string)=>String(data.get(key)??"").trim();
    if(get("website"))return;
    if(!rating||get("name").length<2||get("body").length<10){setNotice("Adınızı, yıldız puanınızı ve en az 10 karakterlik yorumunuzu girin.");return;}
    const db=getSupabaseClient();if(!db)return;
    setBusy(true);setNotice("");
    try{
      const {error}=await db.rpc("submit_site_review",{p_name:get("name"),p_product:get("product"),p_city:get("city"),p_district:get("district"),p_neighborhood:get("neighborhood"),p_rating:rating,p_body:get("body")});
      if(error){setNotice(error.message.includes("Duplicate review")?"Bu yorum zaten gönderilmiş.":"Yorum kaydedilemedi. Tekrar deneyin.");return;}
      form.reset();setRating(0);setOpen(false);setNotice("Yorumunuz kaydedildi. Teşekkür ederiz!");
      const result=await db.rpc("list_site_reviews",{p_offset:0});
      if(!result.error){setReviews((result.data??[]) as Review[]);setMore((result.data??[]).length===30);}
      else setNotice("Yorumunuz kaydedildi. Listeyi yenilemek için sayfayı tekrar açın.");
    }catch{setNotice("Bağlantı hatası. Lütfen tekrar deneyin.");}finally{setBusy(false);}
  }
  return <section id="yorumlar" aria-label="Müşteri yorumları" lang="tr" className="nil-scene nil-scene--rev nil-review-page">
    <div className="nil-review-page__backdrop" style={{backgroundImage:"linear-gradient(90deg,rgba(9,7,6,.46),rgba(9,7,6,.58)),url("+heroImage+")"}}/>
    <div className="nil-review-page__layout">
      <div className="nil-review-page__intro" data-s="fade">
        <p className="nil-review-page__eyebrow">NİL MOBİLYA · MÜŞTERİ DENEYİMLERİ</p>
        <h2>Yorumlar <span aria-hidden="true">—</span></h2>
        <p>Deneyimlerinizi paylaşın, diğer ziyaretçilerin yorumlarını keşfedin.</p>
        <div className="nil-review-page__trust"><span><MessageCircle size={20}/> Herkese açık yorumlar</span><span><Star size={20}/> Üyeliksiz değerlendirme</span></div>
      </div>
      <div className="nil-review-page__form" data-s="frame" style={{overflowY:"auto",overscrollBehavior:"contain",minHeight:0,maxHeight:"min(58vh, 580px)"}}>
        <div className="nil-review-page__formhead"><Pencil size={23}/><div><h3>Yorum Yaz</h3><p>Deneyiminizi paylaşmak için üyelik gerekmez.</p></div></div>
        {!open?<button type="button" disabled={!ready} className="nil-review-page__submit disabled:opacity-50" onClick={()=>{setOpen(true);setNotice("");}}>Yorum yaz</button>:
        <form onSubmit={submit}>
          <div className="nil-review-page__fields">
            <label className={field}><span>Görünecek ad</span><input name="name" required minLength={2} maxLength={60} placeholder="Örn. Ayşe K."/></label>
            <label className={field}><span>Ürün</span><select name="product" required defaultValue=""><option value="">Ürün seçin</option>{products.map(p=><option key={p}>{p}</option>)}</select></label>
            <label className={field}><span>İl (isteğe bağlı)</span><input name="city" maxLength={60} placeholder="İstanbul"/></label>
            <label className={field}><span>İlçe (isteğe bağlı)</span><input name="district" maxLength={60} placeholder="Eyüpsultan"/></label>
            <label className={field}><span>Semt / mahalle (isteğe bağlı)</span><input name="neighborhood" maxLength={80} placeholder="Yeşilpınar"/></label>
          </div>
          <div className="nil-review-page__rating"><span>Puanınız</span><div role="group" aria-label="Yıldız puanı">{[1,2,3,4,5].map(n=><button key={n} type="button" aria-label={n+" yıldız"} aria-pressed={rating===n} onClick={()=>setRating(n)}><Star size={23} fill={n<=rating?"currentColor":"none"}/></button>)}</div></div>
          <label className={field}><span>Yorumunuz</span><textarea name="body" rows={3} required minLength={10} maxLength={1200} placeholder="Deneyiminizi yazın..."/></label>
          <div hidden aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off"/></div>
          <label className="mb-3 flex items-start gap-2 text-xs"><input type="checkbox" required className="mt-1"/><span>Görünecek adımın, puanımın, yorumumun ve isteğe bağlı eklediğim konumun herkese açık yayımlanmasına açık rıza veriyorum. Açık adres, telefon veya başka kişilerin bilgilerini paylaşmıyorum.</span></label>
          <p className="nil-review-page__disclaimer mb-3"><a className="underline" href="/yasal/kvkk-aydinlatma">KVKK aydınlatma metni</a> · Yorumlar sipariş doğrulamasından geçmemektedir.</p>
          <div className="nil-review-page__actions"><button type="button" disabled={busy} onClick={()=>setOpen(false)}>Vazgeç</button><button type="submit" disabled={busy} className="nil-review-page__submit disabled:opacity-50"><Send size={17}/>{busy?"Gönderiliyor…":"Yorumu Gönder"}</button></div>
        </form>}
        {notice&&<p className="nil-review-page__notice" role="status">{notice}</p>}
        {failed&&<p className="nil-review-page__notice" role="status">Yorum sistemi şu anda erişilebilir değil.</p>}
      </div>
      <div className="nil-review-page__results" data-s="fade" style={{overflowY:"auto",overscrollBehavior:"contain"}}>
        <h3>Ziyaretçi Yorumları</h3>
        <p className="text-xs text-[#bda58e] mb-2">Yorumlar ziyaretçiler tarafından paylaşılır; alışveriş ve konum doğrulanmaz.</p>
        {failed?<p>Yorumlar yüklenemiyor.</p>:!ready?<p>Yorumlar yükleniyor…</p>:reviews.length===0?<div className="nil-review-page__empty"><MessageCircle size={32}/><strong>Henüz yorum bulunmuyor.</strong><p>İlk yorumu siz yazın.</p></div>:
          <div className="nil-review-page__cards" style={{maxHeight:"none",overflowY:"auto"}}>{reviews.map(r=><article key={r.id}>
            <div className="nil-review-page__cardtop"><b>{r.display_name}</b><span aria-label={r.rating+" / 5"}>{"★".repeat(r.rating)}{"☆".repeat(5-r.rating)}</span></div>
            <small>{r.product} · {new Date(r.created_at).toLocaleDateString("tr-TR")}</small>
            {(r.city||r.district||r.neighborhood)&&<small className="flex items-center gap-1"><MapPin size={13}/>{[r.city,r.district,r.neighborhood].filter(Boolean).join(" / ")}</small>}
            <p>{r.body}</p>
          </article>)}{more&&<button type="button" className="nil-review-page__first" disabled={loadingMore} onClick={()=>void loadMore()}>{loadingMore?"Yükleniyor…":"Daha fazla yorum"}</button>}</div>}
      </div>
    </div>
  </section>;
}
