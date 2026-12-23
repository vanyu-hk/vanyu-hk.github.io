---
title: "第一次用 OpenWrt：先搭单设备测试网"
description: "保持原主路由和家庭 Wi-Fi 不动，用一台备用设备验证 WAN、LAN、DHCP 和回退。"
pubDate: "2026-12-22"
publishedAt: "2026-12-22T14:20:07+08:00"
tags: ["网络", "OpenWrt", "技术笔记"]
category: "network"
draft: false
cover: "/images/guide/openwrt-test-topology.svg"
coverAlt: "原主路由与 OpenWrt 单机测试网络拓扑示意"
---

## 先理解接口

第一次测试 OpenWrt，不必更换全家的主路由。先让一台测试设备经过备用 OpenWrt 上网，并确认其他设备仍正常。

- **WAN**：通向上游网络的接口。
- **LAN**：通向测试电脑或接入点的接口。
- **LuCI**：OpenWrt 的网页管理界面。
- **DHCP**：自动给测试电脑分配网络地址和默认网关。

![原主路由与OpenWrt单机测试网络拓扑](/images/guide/openwrt-test-topology.svg)

[查看清晰原图](/images/guide/openwrt-test-topology.svg)（原创示意，不代表真实家庭网络。）

以下是根据既有技术笔记整理的**操作演练方案**，未在读者的硬件上实测。

## 用备用双网口设备做测试

1. 另一台设备留在原 Wi-Fi，作为是否影响家庭网络的对照。
2. 识别备用机 WAN 和 LAN，不要只根据接口排列顺序猜。仅将测试电脑连接备用机 LAN，临时关闭该电脑的 Wi-Fi。
3. 在 LuCI 核对 LAN 和上游网段不重叠；不要更改原路由的 DHCP。例如，若原网段为 `192.168.1.0/24`，独立测试 LAN 可用 `192.168.50.0/24`，具体须与实际环境核对。
4. 用新增网线连「主路由 LAN → OpenWrt WAN」。检查 WAN 已从上游取得地址，测试电脑的默认网关是 OpenWrt 的 LAN 地址。

Windows 用 `ipconfig` 查看测试有线接口；Linux 用 `ip route show default`，macOS 用 `route -n get default` 查看默认路由。只检查本次有线连接，不要公开自己的实际地址。

## 三项验收和回退

| 检查 | 预期结果（非实测数据） |
| --- | --- |
| 测试电脑访问 LuCI 和 HTTPS 网页 | 管理界面与互联网均正常 |
| 原 Wi-Fi 的对照设备访问 HTTPS 网页 | 原网络仍正常 |
| 拔掉新增的上联网线 | 仅测试网失去互联网；接回可恢复 |

要用手机测试，可将独立 AP 连到 OpenWrt LAN，使用 AP/桥接模式、关闭该 AP 自身的 DHCP，并设置不同的 Wi-Fi 名。手机连接测试 Wi-Fi 后看详情里的「路由器」；临时关闭蜂窝与已有 VPN，避免误把另一路连接当成测试结果；完成后恢复。

这只限制改动的影响范围，并不自动阻止测试设备访问上游家庭网；不要接入不可信设备。

## 没有备用设备怎么办？

可在虚拟机里练习，使用隔离的内部虚拟网络作为 LAN，另一虚拟网卡使用 NAT 作为 WAN。在相同的内部虚拟 LAN 内用另一台测试 VM 验收。Host-only 并不等于真实手机能够连接；镜像必须匹配 CPU 架构、设备和安装方式，不要把 x86 的镜像装进 ARM 路由器。

参考：[OpenWrt 项目与固件选择](https://github.com/openwrt/openwrt) · [LuCI 项目](https://github.com/openwrt/luci) · [VirtualBox 虚拟网络说明](https://docs.oracle.com/en/virtualization/virtualbox/7.2/user/networkingdetails.html)。

回退只需拆除新增连线，让测试设备回原网。第一轮都未通过，就不要安装额外插件或全屋换网，更不要刷现用主路由。
