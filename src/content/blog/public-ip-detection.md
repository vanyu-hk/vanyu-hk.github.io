---
title: "公网 IP、分流与泄漏排查"
description: "结合 RDAP、BGP、GeoIP 与设备侧检测，判断公网出口和分流是否符合预期。"
pubDate: "2026-12-22"
publishedAt: "2026-12-22T11:54:12+08:00"
tags: ["VPS", "网络", "技术笔记"]
category: "network"
draft: false
cover: "/images/network-guide/public-ip-detection.svg"
coverAlt: "公网 IP 登记、路由与地理定位观察角度示意"
series: "网络与 VPS 实战入门"
seriesOrder: 1
level: "beginner"
sourceType: "mixed"
verifiedAt: "2026-12-22"
testEnv: "脱敏运维知识库整理"
updatedDate: "2026-12-22"
---

> 本文整理自既有运维知识库，为公开脱敏版；原件与私密配置独立保留。

## 一分钟看懂

IP 地址像门牌号。登记册告诉你这一片归谁维护，道路路标告诉你从哪里到达，而地图可能标出不同地区。查询结果不能互相替代。

![一个公网 IP 有多种观察角度。登记、路由、地理位置和真实请求不是同一件事](/images/network-guide/public-ip-detection.svg)

[查看清晰原图](/images/network-guide/public-ip-detection.svg)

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

## 新手实测：用一个公开的示例 IP 看懂查询

以下选择公共 DNS 解析器的公开地址 **8.8.8.8**，不使用任何个人服务器。查询 [RIPEstat Network Info API](https://stat.ripe.net/data/network-info/data.json?resource=8.8.8.8) 返回的数据样本（2026-12-21 20:59 UTC）包括：

```json
{
  "asns": ["15169"],
  "prefix": "8.8.8.0/24"
}

```

这里的 15169 是观测到的自治系统编号（ASN），/24 是路由前缀；它不是物理服务器位置，也没有判定地址是家庭宽带还是数据中心。这是公开路由资料的只读查询，不是探测服务器端口。

### 本地实际演练：先区分地址类型

2026-12-22 使用 Python 标准库 ipaddress 对五个公开或文档示例地址进行离线分类，观察结果：

| 示例 | 类型 | 全局可路由标记 |
| --- | --- | --- |
| 127.0.0.1 | IPv4 本机回环 | False |
| 192.168.1.10 | IPv4 私有网络 | False |
| 8.8.8.8 | IPv4 公网示例 | True |
| ::1 | IPv6 本机回环 | False |
| 2001:db8::1 | IPv6 文档示例 | False |

可用以下代码复现（不发送网络请求）：

```python
import ipaddress
for text in ["127.0.0.1", "192.168.1.10", "8.8.8.8", "::1", "2001:db8::1"]:
    ip = ipaddress.ip_address(text)
    print(text, ip.version, ip.is_global, ip.is_loopback)

```

### 自己的设备怎么测？

关代理记录实际公网出口；开代理后在同一个设备及测试网站再查 IPv4 与 IPv6。再分别核验 DNS 和 WebRTC，明确是否有不符合预期的公网地址。只在自己的设备上进行实际出口测试，不复制私密地址、账户信息或测试页面的完整截图到公开文章。

### 复现同类本地实验

[下载 Python 本地演练脚本](/examples/local-network-lab.py)，在电脑上用 `python3 local-network-lab.py` 运行。脚本只访问本机回环地址、使用临时示例文件；TLS 演练需要本机 OpenSSL，无需服务器密码或代理配置。
