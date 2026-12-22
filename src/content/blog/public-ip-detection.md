---
title: "公网 IP、分流与泄漏排查"
description: "结合 RDAP、BGP、GeoIP 与设备侧检测，判断公网出口和分流是否符合预期。"
pubDate: "2026-12-22"
tags: ["VPS", "网络", "技术笔记"]
draft: false
---

> 本文整理自既有运维知识库，为公开脱敏版；原件与私密配置独立保留。

## 各类信息回答什么
| 信息 | 解读 |
|---|---|
| RDAP | 地址段登记组织和登记信息 |
| BGP / RIPE RIS | 观测到的前缀和起源 ASN |
| GeoIP / IPinfo | 地址地理位置和网络类型的参考 |
| AbuseIPDB 等 | 可选的外部声誉数据，不构成归属或安全的单独证明 |

登记国家、路由归属、地理数据库及网站判断可能不同。参考公开来源：[IANA RDAP](https://www.iana.org/assignments/rdap-dns/rdap-dns.xhtml) · [RIPEstat](https://stat.ripe.net/) · [IPinfo](https://ipinfo.io/)。

## 设备侧复现
先记录关闭代理的 IPv4 与 IPv6 基线；再使用真实设备和业务路径查地址，开启分流时核对测试网站是否命中预期规则。另行检查 DNS 与 WebRTC 并与基线对照。非预期运营商的公网 IP 比局域网地址、`.local` 或不同地区的 DNS 解析器更值得进一步核查；不要为查询页面授予不必要的相机、麦克风或定位权限。

本地 Python 查询工具可结合 RDAP 和公开 BGP 数据；内网地址不应交给外部服务，可选 API 凭证放本机环境而非文章、代码或公开仓库。脚本侧查询与浏览器侧验证互补，不能相互替代。
