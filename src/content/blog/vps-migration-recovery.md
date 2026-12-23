---
title: "VPS 迁移与恢复清单"
description: "迁移之前备份、在新机安全恢复，以及 DNS、服务和证书逐项验收。"
pubDate: "2026-12-22"
publishedAt: "2026-12-22T11:54:12+08:00"
tags: ["VPS", "网络", "技术笔记"]
category: "network"
draft: false
cover: "/images/network-guide/vps-migration-recovery.svg"
coverAlt: "VPS 备份、恢复与逐项验收流程示意"
series: "网络与 VPS 实战入门"
seriesOrder: 5
level: "intermediate"
sourceType: "mixed"
verifiedAt: "2026-12-22"
testEnv: "脱敏运维知识库整理"
updatedDate: "2026-12-22"
---

> 本文整理自既有运维知识库，为公开脱敏版；原件与私密配置独立保留。

## 一分钟看懂

像搬家一样，打包好只是第一步；到新家后还要把物品拆开并确认能用。更换服务器也是如此。

![VPS 搬家：备份到验收。不把打包成功当作恢复成功](/images/network-guide/vps-migration-recovery.svg)

[查看清晰原图](/images/network-guide/vps-migration-recovery.svg)

## 确认迁移类型

先确认商家迁移是否携带磁盘及原 IP；迁移可能重建实例，不能默认是原地换 IP。记录要恢复的服务、系统版本、面板版本、DNS 记录、证书及续期任务。为服务迁移安排可接受的维护时间。

## 备份并证明可恢复

使用 SQLite 在线备份制作面板数据库副本，核查完整性（路径为示意）：

```sh
sqlite3 /secure/backup/panel.db 'PRAGMA quick_check;'
gzip -t backup.tar.gz
tar -tzf backup.tar.gz
sha256sum backup.tar.gz

```

另存服务配置、证书与续期任务、站点数据、DNS 导出；备份材料可能含密钥和连接凭证，应限制访问。至少保留两份受限的异机备份。校验归档可读性不等于已成功试恢复，也不等于完成了全盘镜像。

## 在新机恢复

1. 保存新机当前配置以及应急控制台访问方式，确认系统和面板版本。
2. 恢复数据库前停止对应服务、备份新机文件；恢复后核对权限、监听和日志。
3. 新机先验证管理通道和服务运行，再修改需要迁移的 DNS；灰云与橙云应符合实际协议和部署要求。
4. 从真实客户端逐条核验，不因 SSH 或 Ping 成功就认为所有入口正常。

## 验收与回退

分别核对：管理界面、直连服务、外部转发、HTTPS、网站、出口 IP、证书呈递与自动续期，再停旧机。旧机如仍能使用则保留至验收；若迁移必须重建，回退路径为离线备份恢复，而非假设旧实例仍在线。

此文为原迁移恢复手册公开脱敏版，不展示真实地址、面板配置、原始截图、私有备份路径和归档哈希。

## 新手实操：用一份小数据库练习备份

危险点是把生产数据库直接覆盖或在服务商重建实例之前没有可恢复备份。因此先在电脑或本地临时目录用示例文件练习，不需要真实服务器。

以下命令的文件名称为本地示例，不含任何真实节点参数：

```sh
gzip -t demo.tar.gz && echo 'gzip stream OK'
tar -tzf demo.tar.gz
sha256sum demo.tar.gz copy.tar.gz
sqlite3 restored.db 'PRAGMA quick_check;'

```

Mac 的哈希计算可改用 `shasum -a 256`。四步分别确认压缩流可读、归档成员、两份副本是否一致、SQLite 数据库基本结构是否正常。

### 本地实际演练：不碰生产数据库

2026-12-22，使用 Python SQLite 建立只有 3 条普通文字的示例表，通过 SQLite 在线备份生成副本，再创建 gzip tar 归档、复制、比较 SHA-256、解包并重新打开数据库。

| 验收项目 | 实际结果 |
| --- | --- |
| 压缩归档可解压 | 是 |
| 两份归档 SHA-256 一致 | True |
| 归档成员 | backup.db |
| SQLite quick_check | ok |
| 恢复后 SELECT count(*) | 3 |

这只是独立本地演练，说明备份流程和数据恢复可行；它没有证明线上面板、证书或节点已成功恢复。生产迁移必须再核对管理入口、实际服务、证书与客户端，并保留可用的应急控制台。

### 正式迁移的检查清单

1. 确认服务商是否传盘；先拿到备份及验证副本。
2. 新服务器先验证管理访问，再恢复需要的数据。
3. 分别验证 HTTPS、域名解析、直连及转发。
4. 手机使用 Wi-Fi 和流量各测一次，并检查续期任务。
5. 全部成功，才退役旧入口；中间失败则先回退，而不是直接删除旧配置。

### 复现同类本地实验

[下载 Python 本地演练脚本](/examples/local-network-lab.py)，在电脑上用 `python3 local-network-lab.py` 运行。脚本只访问本机回环地址、使用临时示例文件；TLS 演练需要本机 OpenSSL，无需服务器密码或代理配置。
