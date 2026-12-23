---
title: "Hy2 与 VLESS：协议区别、替代方案与对照测试"
description: "从传输、验证、入口出口和实际性能理解常见代理协议。"
pubDate: "2026-12-22"
publishedAt: "2026-12-22T11:54:12+08:00"
tags: ["VPS", "网络", "技术笔记"]
category: "network"
featured: true
draft: false
cover: "/images/network-guide/hy2-vless-comparison.svg"
coverAlt: "Hy2 与 VLESS + REALITY 传输对照示意"
series: "网络与 VPS 实战入门"
seriesOrder: 2
level: "beginner"
sourceType: "mixed"
verifiedAt: "2026-12-22"
testEnv: "脱敏运维知识库整理"
updatedDate: "2026-12-22"
---

> 本文整理自既有运维知识库，为公开脱敏版；原件与私密配置独立保留。

## 一分钟看懂

两种协议就像两种送货方式。路的起点、终点不变，但数据怎么运过去不同；某条网络能送 TCP，不代表 UDP 也一样通。

![同一终点，不同传输方式。Hy2 与 VLESS + REALITY / TCP 对照](/images/network-guide/hy2-vless-comparison.svg)

[查看清晰原图](/images/network-guide/hy2-vless-comparison.svg)

> **结论：将 VLESS + REALITY 与 Hy2 平行对照，不急于替换。** 在本次案例中，VLESS 对照配置使用 TCP，Hy2 使用基于 UDP 的 QUIC。应以同一接入网络晚高峰的实际视频表现而非单次延迟决定。

## 1. 先分清协议、传输和出口

**VLESS** 是代理协议，**RAW（原 TCP 传输）或 XHTTP** 决定客户端和服务器之间怎么传，**REALITY 或 TLS** 决定这一段怎么保护。VLESS 常见配置使用 UUID；不能把 VLESS 一概说成「自己从不加密」：常见 `none` 配置依赖外层保护，当前 Xray 文档也已有单独的 VLESS Encryption 选项。本文比较的是典型的 **VLESS + RAW/TCP + REALITY**，不是所有 VLESS 组合。[VLESS 官方配置](https://xtls.github.io/en/config/inbounds/vless.html) · [Xray 传输配置](https://xtls.github.io/en/config/transport.html)

**Hy2（Hysteria 2）** 把代理建在 QUIC 上，客户端到服务端走 UDP，并使用 QUIC 的 TLS 保护。它支持转发 TCP 和 UDP，所以 **Hy2 走 UDP 不等于只能打开 UDP 应用**：浏览器的 HTTPS、普通下载一样可以经由 Hy2，服务器再连接目标网站。[Hysteria 2 协议规范](https://v2.hysteria.network/docs/developers/Protocol/)

| 比较项 | Hy2（测试组合） | VLESS + REALITY（对照） |
| --- | --- | --- |
| 手机 → VPS | QUIC / UDP | RAW / TCP |
| 验证 | 独立密码；客户端校验证书 | UUID；REALITY 参数配对 |
| 高延迟＋掉包 | UDP 路径健康时值得测试吞吐和缓冲 | 不依赖 UDP 路径，可作对照 |
| 典型限制 | UDP 被限速或丢弃时，可能卡顿或握手失败 | TCP 丢包重传也会拖慢下载 |
| 切换后出口 | 由服务器或下游代理决定 | 同样由服务器或下游代理决定 |

QUIC 的多流机制能减少一条流的丢包阻塞其他流，但丢包仍可能影响整条连接的拥塞控制。**Hy2 不保证更低的延迟，也不会自动补足线路带宽。** 如果无论什么协议，测试机在晚高峰都很卡，该比较线路或前置节点，而不是继续堆协议。换协议也不会把机房 IP 变成住宅 IP。[QUIC 标准](https://www.rfc-editor.org/rfc/rfc9000.html)

## 2. 常见替代协议与方案

| 选项 | 客户端到服务器怎么传 | 适合什么时候考虑 |
| --- | --- | --- |
| [TUIC](https://github.com/tuic-protocol/tuic) | QUIC / UDP | 与 Hy2 最接近。想同线路对照可试；先核对两端协议版本，遇到 UDP 被封并不是 TCP 备份。 |
| [Trojan](https://trojan-gfw.github.io/trojan/protocol) | 经典方案为 TLS / TCP | 手里已有支持 Trojan 的客户端、证书和服务端时，可作另一个 TCP 对照。 |
| [Shadowsocks 2022](https://shadowsocks.org/doc/sip022.html) | 代理协议的 TCP 和 UDP 形式；AEAD 加密 | 想用较简洁的代理时。确认两端支持同一 2022 加密方式，别把旧版 SS 配置当成 2022。 |
| [VMess](https://xtls.github.io/en/config/inbounds/vmess.html) | V2Ray/Xray 代理协议，外层可不同 | 已有节点或旧客户端要兼容时保留；不必为这次测速专门新建。 |
| [VLESS + XHTTP](https://xtls.github.io/en/config/transport.html) | 保留 VLESS，改用 XHTTP 传输 | 想比较 VLESS 的另一种传输时再测。它不是一个替代 VLESS 的新代理协议。 |
| [NaïveProxy](https://github.com/klzgrad/naiveproxy) | 通过 HTTPS 连接代理，使用 HTTP/2 或 HTTP/3 等支持的模式 | 想评估 HTTP 正向代理方案时考虑；先查手机客户端和服务端组合。 |
| [WireGuard](https://www.wireguard.com/protocol/) | UDP 上的 IP 隧道 | 更适合整机或路由器 VPN、访问私网；与应用代理不是同一层，也不是 UDP 受限时的备选。 |

这里列的是适合对照的代表，不是速度排名。**3x-ui、Xray、sing-box、Shadowrocket** 分别是面板、代理核心或客户端，不是协议名。选型时先看手机和服务器组合支持什么，再看网络适不适合。

## 3. 测试机实测：入口可以不同，出口相同

- IPv4 和 IPv6 分别使用独立的 UDP 入口，原 VLESS 配置保留。

- **已验证：** 在 VPS 端使用 Hy2 客户端，通过两个入口分别完成代理请求；目标网站返回同一个测试机 IPv4。两条服务均配置为只走 IPv4 出站；测试也未通过代理连通纯 IPv6 测试目标。[Hy2 出站配置说明](https://v2.hysteria.network/docs/advanced/Full-Server-Config/#customizing-direct-outbound)

- **尚未验证：** iPhone → 测试机的公网 UDP 连通性、联通晚高峰速度、IPv6 是否比 IPv4 快。服务端测试不能代替手机端测试。

运维备注：若本机 IPv6 回环被停用，自连测试会异常。临时开启回环后验证并恢复原设定，并不等于让代理开放公网 IPv6 出口。

## 4. 用 Shadowrocket 做一次公平对比

1. **先隔离协议差异。** 同一部手机、同一 Wi‑Fi 或蜂窝网络、不走中转，按「VLESS IPv4 → Hy2 IPv4 → VLESS IPv4」切换测试。用同一个视频、固定清晰度，每轮跑 2–3 分钟，记录首播等待、卡顿次数和持续下载速度。

2. **再隔离入口差异。** 在确认手机当前网络有 IPv6 后，同一时段测 Hy2 IPv4 与 Hy2 IPv6。它们出站一样，结果可能反映联通到服务器的 IPv4/IPv6 路径差异，并不代表出口变了。

3. **按结果选主力。** Hy2 多轮更少缓冲，就留它作视频常用；只有 Hy2 超时，先用 VLESS 排除 UDP 路径问题；两个协议都慢，优先查线路和高峰拥塞。不要单凭一次测速或 Ping 判断。

## 新手实测案例：为什么同一个节点在两张卡上表现不同？

2026-12-19 的历史手机测试记录中，使用同一海外服务器的 Hy2 节点时，用户报告如下（不披露节点地址和认证配置）：

| 手机接入网络 | IPv4 入口 | IPv6 入口 |
| --- | --- | --- |
| 中国移动 | 不可用 | 可用 |
| 中国联通 | 不可用 | 不可用 |

这是当时特定网络和节点组合的实际体验报告，不是所有移动/联通用户的长期结论，也不是确认 UDP 被封锁的证据。IPv4 与 IPv6 通常拥有不同的路由、互联和防火墙路径，结果差异完全可能出现在传输层之前。

### 具体怎么测试

1. 先选择同一手机、同一张 SIM 或 Wi-Fi，在同一时段保持测试环境一致。
2. 用已知可用的 VLESS + REALITY / TCP 节点访问网页，记录能否建立实际连接。
3. 切换到同地址族的 Hy2 节点，记录握手结果，再播放同一个固定清晰度的视频 5 分钟。
4. 记录持续速度、首播等待、缓冲次数，而不是只看延迟数字。如果协议端口不同，标注这项变量未控制。

| 实验组 | 握手 | 网页访问 | 视频缓冲 | 出口地址族 |
| --- | --- | --- | --- | --- |
| TCP 方案 | 待填写 | 待填写 | 待填写 | 待填写 |
| Hy2 方案 | 待填写 | 待填写 | 待填写 | 待填写 |

这是可复制的测试记录模板，不是新的测速结果。

协议不决定住宅或机房 IP 属性，也不会自动改善服务商实际线路。参考 [Hysteria 2 协议规范](https://v2.hysteria.network/docs/developers/Protocol/) 及 [VLESS 文档](https://xtls.github.io/en/config/inbounds/vless.html)。
