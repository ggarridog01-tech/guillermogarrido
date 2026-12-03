<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>ServerPulse | Servidores, Linux, Contenedores, Windows y Redes</title>
<style>
* { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body { font-family: system-ui, sans-serif; background: #090d16; color: #f1f5f9; line-height: 1.6; }
header { background: #090d16; border-bottom: 1px solid #1e293b; padding: 14px 5%; display: flex; justify-content: space-between; align-items: center; position: sticky; top: 0; z-index: 50; }
.logo { font-size: 1.4rem; font-weight: 800; color: #fff; text-decoration: none; }
.logo span { color: #38bdf8; }
nav a { color: #94a3b8; text-decoration: none; margin-left: 18px; font-size: 0.92rem; font-weight: 500; }
nav a:hover { color: #38bdf8; }
.hero { max-width: 1150px; margin: 0 auto; padding: 32px 5% 24px; border-bottom: 1px solid #1e293b; }
.hero h1 { font-size: 2rem; margin-bottom: 8px; }
.hero p { color: #94a3b8; margin-bottom: 18px; }
.controls { display: flex; flex-wrap: wrap; gap: 10px; }
.controls input { flex: 1; min-width: 240px; padding: 10px 14px; border-radius: 8px; border: 1px solid #334155; background: #111827; color: #fff; }
.btns { display: flex; flex-wrap: wrap; gap: 6px; }
.btn { background: #111827; border: 1px solid #1e293b; color: #94a3b8; padding: 8px 13px; border-radius: 8px; cursor: pointer; font-weight: 600; font-size: 0.85rem; }
.btn.active, .btn:hover { background: #38bdf8; color: #090d16; border-color: #38bdf8; }
main { max-width: 1150px; margin: 0 auto; padding: 20px 5%; }
h2 { font-size: 1.35rem; margin: 28px 0 14px; border-left: 4px solid #38bdf8; padding-left: 12px; scroll-margin-top: 80px; }
h2.cnt { border-color: #10b981; }
h2.tut { border-color: #a855f7; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px; }
.card { background: #111827; border: 1px solid #1e293b; border-radius: 12px; padding: 18px; cursor: pointer; transition: 0.2s; display: flex; flex-direction: column; justify-content: space-between; }
.card:hover { transform: translateY(-3px); border-color: #38bdf8; background: #162033; }
.card.cnt-card:hover { border-color: #10b981; }
.card.tut-card:hover { border-color: #a855f7; }
.card-top { display: flex; justify-content: space-between; margin-bottom: 6px; }
.tag { font-size: 0.72rem; text-transform: uppercase; color: #38bdf8; font-weight: 700; }
.cnt-card .tag { color: #10b981; }
.tut-card .tag { color: #a855f7; }
.sev { font-size: 0.7rem; padding: 2px 7px; border-radius: 4px; font-weight: 700; background: #1e293b; color: #cbd5e1; }
.sev-crit { background: rgba(239,68,68,0.2); color: #f87171; }
.card h3 { font-size: 1.08rem; margin-bottom: 8px; }
.card p { color: #94a3b8; font-size: 0.88rem; margin-bottom: 12px; }
.card-foot { border-top: 1px solid #1e293b; padding-top: 8px; display: flex; justify-content: space-between; font-size: 0.8rem; color: #64748b; }
.card-foot span:last-child { color: #38bdf8; font-weight: 600; }
.cnt-card .card-foot span:last-child { color: #10b981; }
.tut-card .card-foot span:last-child { color: #a855f7; }
.modal { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.88); z-index: 100; justify-content: center; align-items: center; padding: 16px; }
.modal-box { background: #0f172a; border: 1px solid #334155; border-radius: 14px; max-width: 720px; width: 100%; max-height: 88vh; overflow-y: auto; padding: 26px; position: relative; }
.close { position: absolute; top: 14px; right: 16px; background: #1e293b; border: none; color: #fff; font-size: 1.3rem; width: 34px; height: 34px; border-radius: 50%; cursor: pointer; }
.modal-box h2 { border: none; padding: 0; margin: 6px 0; font-size: 1.4rem; }
.meta { font-size: 0.82rem; color: #64748b; margin-bottom: 12px; padding-bottom: 8px; border-bottom: 1px solid #1e293b; }
.modal-box h4 { color: #38bdf8; font-size: 0.9rem; margin: 12px 0 5px; text-transform: uppercase; }
.modal-box p, .modal-box li { color: #cbd5e1; font-size: 0.92rem; margin-bottom: 6px; }
.modal-box ul { margin-left: 18px; margin-bottom: 10px; }
.code-wrap { position: relative; margin-top: 8px; }
pre { background: #050811; border: 1px solid #1e293b; padding: 12px; border-radius: 8px; color: #38bdf8; overflow-x: auto; font-size: 0.84rem; font-family: Consolas, monospace; }
.copy-btn { position: absolute; top: 6px; right: 6px; background: #1e293b; color: #fff; border: 1px solid #334155; padding: 3px 9px; border-radius: 6px; font-size: 0.76rem; cursor: pointer; }
footer { text-align: center; padding: 24px 5%; border-top: 1px solid #1e293b; color: #94a3b8; margin-top: 36px; font-size: 0.88rem; }
footer a { color: #38bdf8; text-decoration: none; }
</style>
</head>
<body>
<header>
  <a href="#" class="logo">Server<span>Pulse</span></a>
  <nav><a href="#noticias">Actualidad</a><a href="#contenedores">Contenedores</a><a href="#tutoriales">Runbooks</a></nav>
</header>
<section class="hero">
  <h1>Actualidad Técnica de Servidores, Kernel, Contenedores y Redes</h1>
  <p>Análisis de arquitectura empresarial, vulnerabilidades CVE, Kubernetes y guías por Guillermo Garrido.</p>
  <div class="controls">
    <input type="text" id="buscador" placeholder="Buscar CVE, kernel, PCIe 6, Docker, Cilium, Windows, VLAN...">
    <div class="btns">
      <button class="btn active" onclick="filtrar('all', this)">Todos (12)</button>
      <button class="btn" onclick="filtrar('noticias', this)">Actualidad</button>
      <button class="btn" onclick="filtrar('contenedores', this)">Contenedores</button>
      <button class="btn" onclick="filtrar('linux', this)">Linux</button>
      <button class="btn" onclick="filtrar('windows', this)">Windows</button>
      <button class="btn" onclick="filtrar('redes', this)">Redes</button>
    </div>
  </div>
</section>
<main>
  <p id="vacio" style="display:none; text-align:center; padding:24px; background:#111827; border-radius:12px;">No hay resultados.</p>
  <h2 id="noticias">Actualidad Técnica & Arquitectura</h2>
  <div class="grid">
    <div class="card" data-cat="noticias linux" onclick="abrir('a1')"><div><div class="card-top"><span class="tag">Seguridad Linux</span><span class="sev sev-crit">CVSS 9.8</span></div><h3>CVE-2026-98432: Use-After-Free en pila TCP/MPTCP</h3><p>Fallo en handshake IPv4 TCP afecta RHEL y Ubuntu con ejecución remota como root.</p></div><div class="card-foot"><span>Kernel</span><span>Ver análisis →</span></div></div>
    <div class="card" data-cat="noticias redes" onclick="abrir('a2')"><div><div class="card-top"><span class="tag">Storage & Hardware</span><span class="sev">PCIe Gen6</span></div><h3>SSDs E1.S PCIe 6.0 exigen refrigeración líquida</h3><p>El consumo de 25W por unidad NVMe en chasis 1U obliga a usar placas frías.</p></div><div class="card-foot"><span>Data Center</span><span>Ver specs →</span></div></div>
    <div class="card" data-cat="noticias windows" onclick="abrir('a3')"><div><div class="card-top"><span class="tag">Windows Server</span><span class="sev">Ciclo Vida</span></div><h3>Fin soporte Windows Server 2022 y salto a 2025</h3><p>Migración de roles FSMO, páginas AD de 32 KB y Hotpatching sin reinicio.</p></div><div class="card-foot"><span>Microsoft</span><span>Ver detalles →</span></div></div>
    <div class="card" data-cat="noticias redes" onclick="abrir('a4')"><div><div class="card-top"><span class="tag">Redes Troncal</span><span class="sev">800GbE</span></div><h3>Ultra Ethernet (UEC 1.1) y NICs 800G en Leaf-Spine</h3><p>Transporte UET con packet spraying elimina bloqueos Head-of-Line de RoCEv2.</p></div><div class="card-foot"><span>Switching</span><span>Ver arquitectura →</span></div></div>
    <div class="card" data-cat="noticias linux" onclick="abrir('a5')"><div><div class="card-top"><span class="tag">Virtualización</span><span class="sev">Linux HCI</span></div><h3>Clústeres KVM/Proxmox con Ceph NVMe distribuido</h3><p>Arquitectura hiperconvergente open source sobre redes dedicadas de 100GbE.</p></div><div class="card-foot"><span>Hypervisor</span><span>Ver arquitectura →</span></div></div>
    <div class="card" data-cat="noticias windows" onclick="abrir('a6')"><div><div class="card-top"><span class="tag">Protocolos</span><span class="sev">Seguridad</span></div><h3>SMB sobre QUIC (UDP 443) reemplaza túneles VPN</h3><p>Cifrado nativo TLS 1.3 sobre QUIC sin exponer el puerto TCP 445.</p></div><div class="card-foot"><span>Windows Server</span><span>Ver detalles →</span></div></div>
  </div>
  <h2 id="contenedores" class="cnt">Contenedores & Kubernetes</h2>
  <div class="grid">
    <div class="card cnt-card" data-cat="contenedores linux" onclick="abrir('c1')"><div><div class="card-top"><span class="tag">Docker • Seguridad</span><span class="sev">Rootless</span></div><h3>Docker Rootless, User Namespaces y Seccomp</h3><p>Ejecución del demonio Docker sin privilegios root contra escape de contenedor.</p></div><div class="card-foot"><span>Runtime</span><span>Ver guía →</span></div></div>
    <div class="card cnt-card" data-cat="contenedores redes" onclick="abrir('c2')"><div><div class="card-top"><span class="tag">Kubernetes • CNI</span><span class="sev">eBPF</span></div><h3>Cilium con plano eBPF frente a kube-proxy</h3><p>Enrutamiento O(1) en kernel Linux y observabilidad L3/L7 con Hubble.</p></div><div class="card-foot"><span>K8s Network</span><span>Ver arquitectura →</span></div></div>
    <div class="card cnt-card" data-cat="contenedores" onclick="abrir('c3')"><div><div class="card-top"><span class="tag">Kubernetes • Hardening</span><span class="sev">Zero Trust</span></div><h3>Pod Security Restricted y NetworkPolicies Deny-All</h3><p>Bloqueo de contenedores privilegiados y microsegmentación entre namespaces.</p></div><div class="card-foot"><span>K8s Security</span><span>Ver comandos →</span></div></div>
  </div>
  <h2 id="tutoriales" class="tut">Runbooks & Guías de Implementación</h2>
  <div class="grid">
