---
title: "3x-ui 换域名：新旧地址并行"
description: "DNS、TLS 证书、客户端和订阅的分阶段切换与回退。"
pubDate: "2026-12-22"
tags: ["VPS", "网络", "技术笔记"]
draft: false
---

> 本文整理自既有运维知识库，为公开脱敏版；原件与私密配置独立保留。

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
