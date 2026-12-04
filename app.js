const categorias = [
  { id: "all", nombre: "Todos (12)" },
  { id: "noticias", nombre: "Actualidad" },
  { id: "contenedores", nombre: "Contenedores" },
  { id: "linux", nombre: "Linux" },
  { id: "windows", nombre: "Windows" },
  { id: "redes", nombre: "Redes" }
];

const articulos = [
  { id: "a1", sec: "noticias", cat: "noticias linux", tag: "Seguridad Linux", sev: "CVSS 9.8", crit: true, titulo: "CVE-2026-98432: Use-After-Free en pila TCP/MPTCP", desc: "Fallo en handshake IPv4 TCP afecta RHEL y Ubuntu con ejecución remota como root.", pie: "Kernel", meta: "CVSS: 9.8 | Subsistema: net/ipv4/tcp_ipv4.c & net/mptcp/", resumen: "Condición de carrera durante el handshake IPv4 TCP con Multipath TCP (MPTCP) activo. Permite a un atacante remoto evadir KASLR y ejecutar código arbitrario como root.", puntos: ["Binarios Go 1.24+ habilitan sockets MPTCP por defecto.", "Contenedores con hostNetwork pueden pivotar al kernel anfitrión.", "Bloquear creación de sockets MPTCP vía sysctl como mitigación inmediata."], codigo: "uname -r && lsmod | grep mptcp\nss -tlpn -f mptcp\nsudo sysctl -w net.mptcp.enabled=0" },
  { id: "a2", sec: "noticias", cat: "noticias redes", tag: "Storage & Hardware", sev: "PCIe Gen6", titulo: "SSDs E1.S PCIe 6.0 (64 GT/s) exigen refrigeración líquida", desc: "El consumo de 25W por unidad NVMe en chasis 1U obliga a usar placas frías.", pie: "Data Center", meta: "Bus: PCIe 6.0 x4 (PAM4) | Factor: EDSFF E1.S | TDP: 25W", resumen: "La señalización PAM4 en PCIe 6.0 alcanza 64 GT/s por línea, elevando el consumo térmico NVMe a 25W por unidad y exigiendo colectores cold plates en chasis 1U.", puntos: ["Operación por debajo de 45°C bajo carga sostenida 4K QD128.", "Reducción de velocidad de ventiladores PWM en ~35%.", "Monitorear temperatura compuesta vía SMART."], codigo: "sudo nvme list -v\nsudo nvme smart-log /dev/nvme0n1 | grep -i temperature" },
  { id: "a3", sec: "noticias", cat: "noticias windows", tag: "Windows Server", sev: "Ciclo Vida", titulo: "Fin de soporte Windows Server 2022 y salto a 2025", desc: "Migración de roles FSMO, páginas AD de 32 KB y Hotpatching sin reinicio.", pie: "Microsoft", meta: "Destino: Windows Server 2025 (Build 26100+)", resumen: "Windows Server 2025 introduce bases de datos Active Directory (NTDS.dit) con páginas de 32 KB, cuentas dMSA y Hotpatching en memoria sin reinicio.", puntos: ["Hotpatching reduce reinicios obligatorios a 4 veces al año.", "En Controladores de Dominio desplegar nodos 2025 limpios y transferir roles FSMO.", "Pila NVMe nativa mejora hasta 70% las IOPS respecto a Server 2022."], codigo: "Get-ComputerInfo | Select-Object WindowsProductName, OsBuildNumber\nnetdom query fsmo\nrepadmin /replsummary" },
  { id: "a4", sec: "noticias", cat: "noticias redes", tag: "Redes Troncal", sev: "800GbE", titulo: "Ultra Ethernet (UEC 1.1) y NICs 800G en Leaf-Spine", desc: "Transporte UET con packet spraying elimina bloqueos Head-of-Line de RoCEv2.", pie: "Switching", meta: "Estándar: UEC 1.1 | Óptica: OSFP 800G | Transporte: UET", resumen: "UET permite packet spraying sobre enlaces ECMP y entrega desordenada en memoria, eliminando bloqueos Head-of-Line de RoCEv2 y tormentas PFC.", puntos: ["Control de congestión telemétrico en microsegundos.", "Cifrado a velocidad de línea (800 Gbps) mediante PSP en SmartNIC."], codigo: "ethtool eth0 | grep -E 'Speed|Duplex|Link detected'\nrdma link show" },
  { id: "a5", sec: "noticias", cat: "noticias linux", tag: "Virtualización", sev: "Linux HCI", titulo: "Clústeres KVM/Proxmox con Ceph NVMe distribuido", desc: "Arquitectura hiperconvergente open source sobre redes dedicadas de 100GbE.", pie: "Hypervisor", meta: "Stack: KVM / QEMU / Ceph | Red: Dual 100GbE", resumen: "KVM combinado con Ceph permite clústeres hiperconvergentes sin puntos únicos de fallo aislando físicamente la red de replicación OSD.", puntos: ["Configurar Jumbo Frames (MTU 9000) de extremo a extremo en red Ceph.", "Usar controladoras en modo HBA/IT y discos NVMe con protección PLP."], codigo: "ceph -s\nceph osd perf\nping -M do -s 8972 -c 4 10.10.20.12" },
  { id: "a6", sec: "noticias", cat: "noticias windows", tag: "Protocolos", sev: "Seguridad", titulo: "SMB sobre QUIC (UDP 443) reemplaza túneles VPN", desc: "Cifrado nativo TLS 1.3 sobre QUIC sin exponer el puerto TCP 445.", pie: "Windows Server", meta: "Protocolo: SMB 3.1.1 sobre QUIC | Cifrado: TLS 1.3", resumen: "Encapsula tráfico SMB dentro de túneles cifrados TLS 1.3 sobre UDP 443, permitiendo acceso remoto seguro sin abrir el puerto TCP 445.", puntos: ["Protege cabeceras contra inspección profunda de paquetes (DPI).", "Control de acceso basado en certificados de cliente."], codigo: "New-SmbServerCertificateMapping -Name 'empresa.com' -Thumbprint 'A1B2C3...' -StoreName My\nSet-SmbServerConfiguration -EnableSMBQUIC $true" },
  { id: "c1", sec: "contenedores", cat: "contenedores linux", tag: "Docker • Seguridad", sev: "Rootless", titulo: "Docker Rootless, User Namespaces y Seccomp", desc: "Ejecución del demonio Docker sin privilegios root contra escape de contenedor.", pie: "Runtime", meta: "Runtime: Docker / containerd | Kernel: User Namespaces", resumen: "Ejecuta dockerd y contenedores dentro de un espacio de nombres sin privilegios, mapeando el UID 0 interno a un usuario sin privilegios en el host.", puntos: ["Montar sistema de archivos raíz en solo lectura (--read-only) y --cap-drop=ALL.", "Limitar PIDs (--pids-limit) para prevenir fork bombs hacia el nodo."], codigo: "dockerd-rootless-setuptool.sh install\ndocker run -d --read-only --cap-drop=ALL --security-opt=no-new-privileges:true --pids-limit=100 nginx:alpine" },
  { id: "c2", sec: "contenedores", cat: "contenedores redes", tag: "Kubernetes • CNI", sev: "eBPF", titulo: "Cilium con plano eBPF frente a kube-proxy", desc: "Enrutamiento O(1) en kernel Linux y observabilidad L3/L7 con Hubble.", pie: "K8s Network", meta: "CNI: Cilium 1.16+ | Tecnología: Linux eBPF / Hubble", resumen: "Cilium reemplaza iptables programando mapas hash directamente en el kernel Linux mediante eBPF, logrando enrutamiento O(1) en clústeres masivos.", puntos: ["Reduce consumo de CPU en nodos worker bajo alto tráfico.", "Visibilidad de flujos L3/L4/L7 en tiempo real con Hubble sin sidecars."], codigo: "cilium install --set kubeProxyReplacement=true --set hubble.relay.enabled=true\ncilium status --wait" },
  { id: "c3", sec: "contenedores", cat: "contenedores", tag: "Kubernetes • Hardening", sev: "Zero Trust", titulo: "Pod Security Restricted y NetworkPolicies Deny-All", desc: "Bloqueo de contenedores privilegiados y microsegmentación entre namespaces.", pie: "K8s Security", meta: "Estándar: Pod Security Restricted | Zero Trust L3/L4", resumen: "Impide contenedores privilegiados y bloquea el movimiento lateral entre namespaces mediante políticas Default Deny-All.", puntos: ["Etiquetar namespaces con pod-security.kubernetes.io/enforce=restricted.", "Bloquear tráfico Ingress y Egress por defecto en cada namespace."], codigo: "kubectl label ns produccion pod-security.kubernetes.io/enforce=restricted\nkubectl get networkpolicies -A" },
  { id: "t1", sec: "tutoriales", cat: "windows", tag: "Runbook • Windows Server", sev: "PowerShell", titulo: "Despliegue automatizado de Active Directory y DNS", desc: "Instalación de roles AD DS y promoción de bosque corporativo desde consola.", pie: "Active Directory", meta: "Nivel: Intermedio | Requisitos: IPv4 estática", resumen: "Instalación de roles AD DS y DNS mediante PowerShell para promover un Controlador de Dominio y validar registros SRV tras el reinicio.", puntos: ["Configurar IP estática y DNS apuntando a 127.0.0.1 antes de promover.", "Validar servicios adws, kdc, netlogon y dns."], codigo: "Install-WindowsFeature -Name AD-Domain-Services, DNS -IncludeManagementTools\nInstall-ADDSForest -DomainName 'corp.empresa.local' -InstallDns:$true -Force:$true\nGet-Service adws, kdc, netlogon, dns" },
  { id: "t2", sec: "tutoriales", cat: "linux", tag: "Runbook • Linux Server", sev: "Sysctl & SSH", titulo: "Hardening Kernel (sysctl), SSH Ed25519 y UFW", desc: "Protección SYN flood, llaves SSH modernas y bloqueo activo con Fail2Ban.", pie: "Hardening", meta: "Sistemas: Ubuntu 24.04 LTS / Debian 12 / RHEL 9", resumen: "Blinda parámetros TCP/IP contra SYN flood y spoofing, restringe SSH a llaves Ed25519 y activa Firewall UFW + Fail2Ban.", puntos: ["Activar tcp_syncookies y rp_filter en sysctl.", "Deshabilitar PermitRootLogin y PasswordAuthentication en sshd_config."], codigo: "sudo sysctl -w net.ipv4.tcp_syncookies=1 net.ipv4.conf.all.rp_filter=1\nsudo ufw default deny incoming && sudo ufw allow 22/tcp && sudo ufw --force enable\nsudo apt update && sudo apt install fail2ban -y" },
  { id: "t3", sec: "tutoriales", cat: "redes", tag: "Runbook • Networking", sev: "802.1Q / LACP", titulo: "Segmentación por VLANs (802.1Q) y agregación LACP", desc: "Port-Channel redundante aislante para producción, storage e IPMI.", pie: "Switching", meta: "Estándares: IEEE 802.1Q, IEEE 802.3ad (LACP)", resumen: "Conectividad redundante hacia servidores físicos mediante Port-Channel LACP transportando VLANs etiquetadas para producción, storage e IPMI.", puntos: ["VLAN 10 (Producción), VLAN 20 (Storage), VLAN 99 (IPMI).", "Activar spanning-tree portfast trunk en puertos hacia servidores."], codigo: "interface range GigabitEthernet1/0/1 - 2\n switchport mode trunk\n switchport trunk allowed vlan 10,20,99\n channel-group 1 mode active\n spanning-tree portfast trunk" }
];

let catActual = "all";

const filtrosBox = document.getElementById("filtros");
categorias.forEach((c, idx) => {
  const btn = document.createElement("button");
  btn.className = "btn" + (idx === 0 ? " active" : "");
  btn.textContent = c.nombre;
  btn.onclick = () => {
    catActual = c.id;
    document.querySelectorAll(".btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    render();
  };
  filtrosBox.appendChild(btn);
});
document.getElementById("buscador").addEventListener("input", render);

function render() {
  const q = document.getElementById("buscador").value.toLowerCase();
  const cont = document.getElementById("contenedor");
  cont.innerHTML = "";

  const secciones = [
    { id: "noticias", titulo: "Actualidad Técnica & Arquitectura", clase: "" },
    { id: "contenedores", titulo: "Contenedores & Kubernetes", clase: "cnt" },
    { id: "tutoriales", titulo: "Runbooks & Guías de Implementación", clase: "tut" }
  ];

  let totalVisibles = 0;

  secciones.forEach(sec => {
    const items = articulos.filter(a => a.sec === sec.id && (catActual === "all" || a.cat.includes(catActual)) && (a.titulo + a.desc + a.tag).toLowerCase().includes(q));
    if (items.length === 0) return;
    totalVisibles += items.length;

    const h2 = document.createElement("h2");
    h2.className = sec.clase;
    h2.textContent = sec.titulo;
    cont.appendChild(h2);

    const grid = document.createElement("div");
    grid.className = "grid";

    items.forEach(item => {
      const card = document.createElement("div");
      card.className = "card" + (sec.clase ? " " + sec.clase + "-card" : "");
      card.onclick = () => abrir(item);

      const top = document.createElement("div");
      top.className = "card-top";
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = item.tag;
      const sev = document.createElement("span");
      sev.className = "sev" + (item.crit ? " sev-crit" : "");
      sev.textContent = item.sev;
      top.append(tag, sev);

      const h3 = document.createElement("h3");
      h3.textContent = item.titulo;

      const p = document.createElement("p");
      p.textContent = item.desc;

      const cuerpo = document.createElement("div");
      cuerpo.append(top, h3, p);

      const foot = document.createElement("div");
      foot.className = "card-foot";
      const s1 = document.createElement("span");
      s1.textContent = item.pie;
      const s2 = document.createElement("span");
      s2.textContent = "Ver detalles →";
      foot.append(s1, s2);

      card.append(cuerpo, foot);
      grid.appendChild(card);
    });

    cont.appendChild(grid);
  });

  if (totalVisibles === 0) {
    const p = document.createElement("p");
    p.style.cssText = "text-align:center; padding:25px; background:#111827; border-radius:12px;";
    p.textContent = "No se encontraron artículos con ese filtro.";
    cont.appendChild(p);
  }
}

function abrir(item) {
  const box = document.getElementById("contenidoModal");
  box.innerHTML = "";

  const tag = document.createElement("div"); tag.className = "tag"; tag.textContent = item.tag;
  const h2 = document.createElement("h2"); h2.textContent = item.titulo;
  const meta = document.createElement("div"); meta.className = "meta"; meta.textContent = item.meta;
  const h4Res = document.createElement("h4"); h4Res.textContent = "Análisis Técnico";
  const p = document.createElement("p"); p.textContent = item.resumen;
  const h4Pts = document.createElement("h4"); h4Pts.textContent = "Puntos Clave en Producción";
  const ul = document.createElement("ul");
  item.puntos.forEach(pt => { const li = document.createElement("li"); li.textContent = pt; ul.appendChild(li); });
  const h4Cmd = document.createElement("h4"); h4Cmd.textContent = "Comandos / Configuración";

  const wrap = document.createElement("div"); wrap.className = "code-wrap";
  const pre = document.createElement("pre"); pre.textContent = item.codigo;
  const btnCopy = document.createElement("button"); btnCopy.className = "copy-btn"; btnCopy.textContent = "Copiar";
  btnCopy.onclick = () => {
    navigator.clipboard.writeText(item.codigo);
    btnCopy.textContent = "¡Copiado!";
    setTimeout(() => { btnCopy.textContent = "Copiar"; }, 2000);
  };
  wrap.append(btnCopy, pre);

  box.append(tag, h2, meta, h4Res, p, h4Pts, ul, h4Cmd, wrap);
  document.getElementById("modal").style.display = "flex";
}

const modal = document.getElementById("modal");
document.getElementById("btnCerrar").onclick = () => { modal.style.display = "none"; };
modal.onclick = e => { if (e.target === modal) modal.style.display = "none"; };
document.addEventListener("keydown", e => { if (e.key === "Escape") modal.style.display = "none"; });

render();

