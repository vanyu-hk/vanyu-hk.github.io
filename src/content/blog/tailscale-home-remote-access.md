---
title: "Tailscale 实战：iPhone 远程控制 Mac，随时使用家里宽带"
description: "一次从零组网的真实折腾记录：用 VNC 远程控制 Mac、配置 Exit Node，理解加密警告、出口方向和 TUN 虚拟网卡冲突。"
pubDate: "2026-12-23"
publishedAt: "2026-12-23T00:06:46+08:00"
tags: ["Tailscale", "WireGuard", "Mac", "iPhone", "VNC", "远程访问", "网络"]
category: "network"
draft: false
cover: "/images/guide/tailscale-home-network.svg"
coverAlt: "Tailscale 私有组网、远程桌面和出口节点三种链路示意"
---

## 1. 先说结果：Tailscale 到底能做什么？

这次实际从手机和 Mac 建立连接开始，尝试了 RealVNC 连接 Mac 自带屏幕共享，随后成功启用 Mac 的出口节点。过程中遇到了 VNC 安全警告、把手机误设为出口节点、后台已开通但手机找不到正确菜单等问题。

**实测边界：** 设备组网、RealVNC 识别 Apple Screen Sharing 服务和出口节点的启用均在实际操作中得到确认；本次没有留存完整远程桌面操作、吞吐量或代理出口 IP 的实测结果。本文中的示意地址、设备名称和流程图均为脱敏演示，不是真实设备信息。

Tailscale 可以把相隔很远的设备连接成一个私有网络（Tailnet）。每台设备都有自己的虚拟地址，例如 `100.100.10.20`。通常不需要公网 IP，也不需要在家庭路由器上进行端口映射。它尽量建立直接加密连接，无法直连时可通过中继转发。

![Tailscale 三种用途的原创示意图](/images/guide/tailscale-home-network.svg)

| 需求 | Tailscale 负责 | 还需要什么 |
| --- | --- | --- |
| 手机控制电脑 | 连接两台设备 | Mac 屏幕共享 + VNC Viewer，或两端安装 RustDesk |
| 手机使用家里宽带 | 将手机互联网流量送到 Mac | Mac 设置为 Exit Node |
| 远程访问文件 | 连接 Mac 的私有地址 | Mac 开启文件共享，iPhone 文件 App |
| 管理自己的 VPS | 通过私网连接服务器 | SSH 或已经安装的管理面板 |

## 2. 第一步：安装并连接设备

1. 在 [Tailscale 下载页](https://tailscale.com/download) 安装 macOS 客户端，在 iPhone App Store 安装 Tailscale。
2. 两台设备登录同一 Tailnet。个人场景中使用同一账号最简单；团队场景也可通过授权加入同一 Tailnet。
3. iPhone 按提示允许添加 VPN 配置，保持两端处于 Connected 状态。
4. 手机上打开 Tailscale，找到 Mac，复制它的虚拟 IPv4 地址。
5. 在 Mac 设备详情中使用 Ping device（如果界面提供），验证设备间可达。

注意：列表中的绿色圆点或 Connected 表示设备在线，不代表每个 TCP 端口一定能连通，也不表示手机已经使用 Mac 的公网出口。

## 3. 手机远程控制 Mac：VNC 与 RustDesk

### 方案 A：Mac 自带屏幕共享 + 手机 VNC 客户端

只在手机安装客户端即可，Mac 不必再安装第三方远控软件。

Mac：

1. 系统设置 → 通用 → 共享。
2. 启用「屏幕共享」，点击信息按钮，访问权限选择仅允许需要远程访问的用户。
3. 如果手机 VNC 客户端需要独立 VNC 密码，在屏幕共享设置中开启允许 VNC 查看器使用密码控制屏幕，设置独立、随机的密码。
4. 不要同时启用 macOS 的远程管理和屏幕共享，也不用将 TCP 5900 映射到公网。

iPhone：

1. 打开 RealVNC Viewer、Screens 5 或 Remote Ripple 等支持 VNC 的客户端。
2. 新建连接，输入 Mac 的 Tailscale 地址（演示：`100.100.10.20`），使用 TCP 5900。
3. 使用 Mac 允许的认证方式登录；若客户端要求 VNC 专用密码，输入刚设置的密码，而不是 Apple ID 密码。

**客户端选择：** RealVNC 官方目前对第三方 VNC 服务连接有付费限制；若已安装可先测试现有版本。Screens 5 是付费应用。Remote Ripple 官方提供免费 VNC 客户端；Mocha VNC Lite 可免费短时测试，但有每次连接五分钟限制。价格与功能以当前 App Store / 官方页面为准。

### 踩坑一：Insecure, unencrypted connection

实际操作时，RealVNC 弹出了 Identity Check，识别出 Apple Screen Sharing，但提示 VNC 连接自身没有加密，也不能确认远端身份。

这不是普通的连接超时：它说明已接触到屏幕共享服务，但还没有完成认证。**只有确认手机正在使用 Tailscale、目标虚拟地址确实属于自己的 Mac，并且连接通过 Tailnet 时**，才继续连接。此时外层 WireGuard 隧道负责保护数据传输；VNC 软件不一定能识别这层加密。

若使用的是普通公网 IP、未知 Wi-Fi 下的局域网地址或无法确认设备归属，切勿忽略警告。不要关闭安全提示，不要将 VNC 端口开放给公网。

### 方案 B：Tailscale + RustDesk

RustDesk 需要在被控制的 Mac 和控制端 iPhone 都安装。Mac 授予屏幕录制、辅助功能等必要权限，并在 RustDesk 的安全设置开启直接 IP 访问（Direct IP access）。设置独立强密码，手机控制端输入 Mac 的 Tailscale 地址（默认 RustDesk 直连端口为 21118，如有改动以实际设置为准）。

这样即使没有自建 RustDesk 中转服务器，也可以利用 Tailscale 建立设备间连接。不要将 RustDesk 直连端口暴露在公网；控制权限仅授予自己需要的设备。

## 4. 用家里的互联网出口：Exit Node

注意，控制电脑和借用电脑网络是两件不同的事。远程桌面可以使用普通 Tailscale 组网，不需要 Exit Node；如果想让手机上网流量通过家里宽带，才需要它。

![出口节点正确与错误方向图](/images/guide/tailscale-exit-node.svg)

### Mac：提供出口

打开 Tailscale Settings，找到 Exit Nodes，勾选 Run as exit node（版本不同也可能在顶部菜单 Exit Node → Run Exit Node）。

建议开启 Launch Tailscale at login，并保持电脑联网、接通电源，必要时在系统设置中禁止自动系统睡眠。关闭显示器与进入系统睡眠不是一回事；合盖后 MacBook 可能睡眠，不能保证提供出口。

### 网页后台：授权

访问 [Machines 管理后台](https://login.tailscale.com/admin/machines)，找到 Mac → 三个点 → Edit route settings（新版可能称 Edit exit node）→ 允许作为出口节点 → Save。

Mac 的 Exit Node 标记出现后，仍需确保对应路由已获批准，不能只依赖设备在线状态。

### iPhone：使用出口

1. 打开手机 Tailscale，退出自身的 Run as exit node 模式。
2. 在首页顶部 Exit Node 下拉菜单选择 Mac，而非点开下方 Mac 的设备详情。
3. 如果看不到出口选项，检查后台审批，随后重新连接手机 Tailscale。
4. 关闭其他手机 VPN；iOS 通常只允许一个 VPN 通道同时运行。

### 踩坑二：手机显示 Running as exit node

第一次误把 iPhone 设置成了出口节点。它意味着「其他设备可以借用手机的网络」，方向完全相反。解决方法是点 Disable，然后在首页出口节点菜单选择 Mac。

### 踩坑三：Mac 显示 Connected，手机还是不使用 Mac

设备详情只展示私有 IP、连接状态、文件传输和 Ping 等功能，不是选择出口的入口。正确做法是回首页顶部选择 Mac，确认显示正在使用该出口。后台批准和手机选择缺一不可。

本次最终确认出口节点可以使用。建议通过下面的方式验证实际流量方向，而不能单凭图标判断。

## 5. 如何验证：把界面状态变成可重复的测试

先关掉 Mac 的代理软件，手机关闭 Wi-Fi、保留移动数据，执行下面三步。使用同一个 IP 查询站点（如 [ipinfo.io](https://ipinfo.io/)），比较同一种地址族，例如 IPv4 与 IPv4，注意双栈设备可能优先展示 IPv6。

| 步骤 | 手机 Exit Node | 预期观察（示意，不是实际测速值） |
| --- | --- | --- |
| A | None | 手机运营商公网出口 |
| B | Mac | 家庭宽带公网出口 |
| C | None | 恢复手机运营商公网出口 |

如果 B 和 Mac 的实际公网 IP 相同，而 A/C 与之不同，即可验证这次测试请求经过 Mac 出口。测试过程中手机仍消耗移动数据，家庭宽带的上行速度、网络延迟和 Mac 运行状态都会影响体验。

如果选中后网页打不开：先验证 Mac 本机能上网，再在手机尝试普通网页与 IP 查询；如果只域名解析失败，检查 DNS；若全部失败，检查是否有其他 VPN 冲突，以及后台批准和访问策略。

## 6. Mac 开 TUN 虚拟网卡后，手机会不会自动用代理？

不保证。系统代理一般面向本机遵循代理设置的应用，而 TUN 模式会接管更多 IP 流量。但 Tailscale 出口转发的包是否进入另一软件的 TUN，取决于该软件、macOS 网络扩展、路由和防火墙设置。

可以做一个双变量对照实验：手机固定选择 Mac Exit Node，保持手机自己的其他 VPN 关闭；分别在 Mac 关闭与开启 TUN 后，同时检查两端公网 IP。

- 手机和 Mac 的测试请求显示同一个代理出口 IP：本次测试请求确实经过了预期出口。
- Mac IP 改变、手机仍是家庭宽带 IP：转发流量没有被该 TUN 接管。
- 手机或电脑断网：可能发生路由、DNS 或 VPN 冲突，先关闭 TUN 恢复原有网络，不要盲目修改防火墙。

这部分在当天仅制定了测试方案，未将 TUN 组合宣布为已验证。更不能由一次 IP 查询推断所有应用、UDP 与 IPv6 都使用相同出口。

## 7. 后续可以扩展的用途

- Mac 文件共享：通过私网 SMB 地址访问文件，避免把工作资料放到公网。
- VPS 私网运维：两台 VPS 加入 Tailnet，以其虚拟地址访问 SSH 或管理面板；先验证各管理设备能够登录和备用控制台可用，再考虑缩小公网管理端口的开放范围，避免锁定自己。
- OpenWrt / 家庭子网路由：授权需要访问的局域网网段后，外出可以访问未安装 Tailscale 的设备。子网路由不同于 Exit Node，不必为了访问家中设备而把所有互联网流量交给家里。

## 8. 安全与日常使用清单

- 使用受信任的账号和多重验证；私网设备仅限本人或授权成员。
- 远控账户使用独立密码、最小权限，及时移除丢失的设备并检查设备有效期。
- Mac 开机、不断网、避免睡眠；需要长期远控时开启登录启动。
- 不在公网暴露 VNC / RustDesk 端口，不把真实设备 IP、Tailnet 域名或认证信息贴到公开文档。
- 断开出口节点即可回到手机原来的网络，不需要卸载 Tailscale。

## 官方参考

- [Tailscale 入门](https://tailscale.com/docs/how-to/quickstart)
- [Tailscale 出口节点配置（macOS）](https://tailscale.com/docs/features/exit-nodes/configure?tab=macos)
- [如何使用出口节点](https://tailscale.com/docs/features/exit-nodes/use?tab=macos)
- [Tailscale 与其他 VPN 共存](https://tailscale.com/docs/reference/faq/other-vpns)
- [Apple 屏幕共享设置](https://support.apple.com/en-au/guide/mac-help/mh11848/mac)
- [RealVNC iOS 客户端与第三方服务收费说明](https://www.realvnc.com/en/connect/download/viewer/ios/)
- [Remote Ripple 客户端](https://remoteripple.com/download/)
- [Tailscale + RustDesk 官方搭建教程](https://tailscale.com/blog/tailscale-rustdesk-remote-desktop-access)

核查时间：2026 年 12 月 23 日（北京时间）。界面名称和客户端资费可能随版本变化。
