---
title: "3x-ui 换域名：新旧地址并行"
description: "DNS、TLS 证书、客户端和订阅的分阶段切换与回退。"
pubDate: "2026-12-22"
publishedAt: "2026-12-22T11:54:12+08:00"
tags: ["VPS", "网络", "技术笔记"]
category: "network"
draft: false
cover: "/images/network-guide/3x-ui-domain-migration.svg"
coverAlt: "换域名：DNS 与 TLS 证书流程示意"
updatedDate: "2026-12-22"
---

> 本文整理自既有运维知识库，为公开脱敏版；原件与私密配置独立保留。

## 一分钟看懂

域名像通讯录里的名字，DNS 给出地址，TLS 证书像身份证。名字能解析不代表证书正确，也不代表应用一定连得通。

![换域名：地址本与身份证。DNS 负责找到服务器，证书负责确认身份](/images/network-guide/3x-ui-domain-migration.svg)

[查看清晰原图](/images/network-guide/3x-ui-domain-migration.svg)

## 先确认到期的是哪一项

域名注册、TLS 证书和 VPS 续费是三个独立的到期时间。切换应在失去旧域名控制权之前完成。

## 新旧并行

1. 添加新域名并确认权威 DNS 已生效。为需要直连的主机设置 A；只有公网 IPv6 已实际启用并验证才加 AAAA。DNS only 仅解析，CDN 开关不是通用协议转发，不要无关修改网站或邮件 DNS。
2. 用两个解析器核对记录（下列域名为示例）：

```sh
dig +short A panel.example.net @1.1.1.1
dig +short A panel.example.net @8.8.8.8
dig +short AAAA panel.example.net @1.1.1.1

```

3. 备份面板数据库、证书与续期配置。为新名字单独签证书，或在两个名字均可验证时使用含两者的过渡证书。

```sh
openssl s_client -connect panel.example.net:443 -servername panel.example.net </dev/null | openssl x509 -noout -dates -ext subjectAltName

```

端口按实际服务替换；从原受控通道管理，不额外公开后台端口。

## 验收与回退

复制客户端配置，核对连接地址与协议预期的 SNI，不盲目替换所有字段。Wi-Fi 与蜂窝分别核验直连、中转、HTTPS、出口、订阅更新。核查面板服务和证书续期任务；自动续期和手机客户端实测是两件事。保留新旧并行约一周或适当周期，失败则回到旧客户端配置，必要时恢复旧证书与续期设置；确认旧站点、邮箱、客户端和订阅全部迁走后再停用旧名称。

## 新手实操：先测试新名字，再切换

以下是文档专用示例域名和地址。执行自己的操作时请替换为自有域名、真实分配的地址及对应服务端口。

```sh
dig +short A panel.example.net @1.1.1.1
dig +short AAAA panel.example.net @8.8.8.8
openssl s_client -connect panel.example.net:443 \
  -servername panel.example.net \
  -verify_hostname panel.example.net \
  -verify_return_error </dev/null

```

正式验证时应在两个解析器都分别查 A 和 AAAA；只在自己确认可用的情况下添加 IPv6。SNI 是连接时期望的主机名，证书也要与该主机名匹配。

在新 DNS 切换前，可以对**自己有权管理的服务器**用如下方法验证 HTTPS（地址仅作示例，不可直接执行）：

```sh
curl --resolve panel.example.net:443:203.0.113.10 -sSI \
  https://panel.example.net/

```

### 实际验证：仅本地实验

2026-12-22，在隔离本地测试中创建一张仅用于演练的临时证书，并启动回环 TLS 服务。使用 OpenSSL 信任该测试证书，分别校验正确和错误的主机名：

| 测试 | 实际结果 |
| --- | --- |
| 同名 panel.example.net | Verification: OK，退出状态 0 |
| 异名 wrong.example.net | hostname mismatch，退出状态 1 |

没有对生产证书或服务器做任何配置修改。实验说明：一台服务能回应，仍不意味着用任何域名都能通过 TLS 校验。真实环境不要通过忽略证书错误来掩盖问题。

### 切换前的最后一次测试

复制客户端节点，保留原节点。新节点核实直连、转发、订阅及出口；失败时直接换回旧节点即可。观察稳定和证书续期情况，旧域名仍有控制权时留一段重叠时间。

### 复现同类本地实验

[下载 Python 本地演练脚本](/examples/local-network-lab.py)，在电脑上用 `python3 local-network-lab.py` 运行。脚本只访问本机回环地址、使用临时示例文件；TLS 演练需要本机 OpenSSL，无需服务器密码或代理配置。
