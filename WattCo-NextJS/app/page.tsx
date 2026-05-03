export default function Home() {
  return (
    <main style={{background:"#000",color:"#fff",minHeight:"100vh",fontFamily:"Arial, sans-serif",padding:"40px"}}>
      <h1 style={{fontSize:"56px",marginBottom:"10px"}}>Watt<span style={{color:"#3b82f6"}}>Co</span></h1>
      <p style={{color:"#aaa",marginBottom:"30px"}}>Power Wear</p>
      <h2 style={{fontSize:"36px"}}>Futuristic Merchandise For Identity</h2>
      <p style={{maxWidth:"700px",lineHeight:1.7,color:"#ccc"}}>
        WattCo menghadirkan pakaian, atribut, dan merchandise custom berkualitas tinggi untuk komunitas,
        organisasi, dan personal brand.
      </p>
      <div style={{marginTop:"30px",padding:"24px",border:"1px solid #222",borderRadius:"16px",maxWidth:"600px"}}>
        <h3>PDH Shirt</h3>
        <p>Kemeja dinas harian navy-black.</p>
        <p><b>Rp175.000</b></p>
        <p>Size: S / M / L / XL</p>
        <a href="https://wa.me/628157047507" style={{display:"inline-block",marginTop:"12px",background:"#22c55e",padding:"12px 18px",borderRadius:"999px",color:"#fff",textDecoration:"none"}}>Checkout WhatsApp</a>
      </div>
    </main>
  )
}