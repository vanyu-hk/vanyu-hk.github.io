// Decimal networking units (GB = 10^9 bytes, Mbps = 10^6 bits/s).
export function estimateTraffic(downloadMbps,uploadMbps,hoursPerDay,days,mode,quotaGB) {
  if (![downloadMbps,uploadMbps,hoursPerDay,days].every(n=>Number.isFinite(n)&&n>=0)||hoursPerDay>24||days>31||!['both','out','in','max'].includes(mode)||!(quotaGB===null||(Number.isFinite(quotaGB)&&quotaGB>0))) throw Error('无效的流量计算参数');
  const f=hoursPerDay*days*3600/8000;
  const down=downloadMbps*f,up=uploadMbps*f;
  const counted=mode==='both'?down+up:mode==='out'?down:mode==='in'?up:Math.max(down,up);
  const availableHours=quotaGB===null||counted===0?null:quotaGB/((counted/(hoursPerDay*days)));
  if (![down,up,counted].every(Number.isFinite)) throw Error("数值超出计算范围");
  return {downloadGB:down,uploadGB:up,countedGB:counted,remainingGB:quotaGB===null?null:quotaGB-counted,availableHours};
}
export function estimateCost({first,renewal,cycle,months,rate,quotaGB}) {
  if(!Number.isFinite(first)||first<0||!(renewal===null||(Number.isFinite(renewal)&&renewal>=0))||![1,3,6,12].includes(cycle)||![12,24].includes(months)||!Number.isFinite(rate)||rate<=0||!(quotaGB===null||(Number.isFinite(quotaGB)&&quotaGB>0))) throw Error('无效的费用计算参数');
  const periods=months/cycle;
  const total=periods===1?first:renewal===null?null:first+(periods-1)*renewal;
  if (!Number.isFinite(first*rate)||(total!==null&&!Number.isFinite(total*rate))) throw Error("数值超出计算范围");
  return {first,firstCNY:first*rate,total,totalCNY:total===null?null:total*rate,monthlyCNY:total===null?null:total*rate/months,perGB:total===null||quotaGB===null?null:total*rate/(months*quotaGB),periods};
}
