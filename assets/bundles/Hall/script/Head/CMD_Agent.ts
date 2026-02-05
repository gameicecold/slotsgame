// //Team

import { _decorator } from 'cc';
import { MyByteArray } from "../../../../Script/MyByteArray";

export class DBR_Qmd_Bind{
    public dwUserID:number;                      //用户标识
    public ParentGameID:number;                 //父代理GameID
    public lDataLenth = 8;                                //8
    public toByteArray():MyByteArray
    {
        var result:MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);
        result.Append_UInt32(this.dwUserID);
        result.Append_UInt32(this.ParentGameID);
        return result;
    }
}

export class DBO_Qmd_Bind_Result{
    public Result:number; //0 失败 1成功 
    public Msg:string; //消息内容
    public read(byte: MyByteArray): DBO_Qmd_Bind_Result 
    {
        var result: DBO_Qmd_Bind_Result = new DBO_Qmd_Bind_Result();
        result.Result = byte.Pop_Byte();
        result.Msg = byte.Pop_String(52);
        return result;
    }
}

export class DBR_Qmd_ReguestUserID{
    public dwUserID:number;                      //用户标识
    public lDataLenth = 4;                                //4
    public toByteArray():MyByteArray
    {
        var result:MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);
        result.Append_UInt32(this.dwUserID);
        return result;
    }
}

export class DBR_Qmd_ReguestAgentCollect{
    public cbQmdAgentUser:number;//是否是代理
    public Parent:number;//父代理GameID
    public Team:number;//记录团队成员的人数
    public SereilWeek:number;//己方本周的流水
    public OutWeek:number;//己方本周的流水业绩
    public ComsWeek:number;//己方本周可获得的佣金
    public ComsAll:number;//己方已拥有的佣金
    public ResultScore:number;//
    public read(byte: MyByteArray): DBR_Qmd_ReguestAgentCollect 
    {
        var result: DBR_Qmd_ReguestAgentCollect = new DBR_Qmd_ReguestAgentCollect();
        result.cbQmdAgentUser = byte.Pop_Byte();
        result.Parent = byte.Pop_UInt64();
        result.Team = byte.Pop_UInt64();
        result.SereilWeek = byte.Pop_UInt64();
       // result.OutWeek = byte.Pop_UInt64()/10000;
       // result.ComsWeek = byte.Pop_UInt64()/10000;
       // result.ComsAll = byte.Pop_UInt64()/10000;
        result.OutWeek = byte.Pop_UInt64();
        result.ComsWeek = byte.Pop_UInt64();
        result.ComsAll = byte.Pop_UInt64();
        result.ResultScore = byte.Pop_UInt64();
        return result;
    }
}

export class DBR_Qmd_TeamInfo{
    public GameID:number;
	public NickName:string;
	public SereilWeek:number;//个人流水业绩
	public OutWeek:number;//team流水业绩
	public Team:number;//团队成员的人数
}

export class DBR_Qmd_ReguestChildAgentInfo{
    public ListCount:number;
    public TeamList:Array<DBR_Qmd_TeamInfo> = [];
    public read(byte: MyByteArray): DBR_Qmd_ReguestChildAgentInfo 
    {
        var result: DBR_Qmd_ReguestChildAgentInfo = new DBR_Qmd_ReguestChildAgentInfo();
        result.ListCount = byte.Pop_Byte();
        for(let i=0;i<result.ListCount;i++){
        let temInfo:DBR_Qmd_TeamInfo = new DBR_Qmd_TeamInfo();
        temInfo.GameID = byte.Pop_UInt32();
        temInfo.NickName = byte.Pop_String(32);
           // temInfo.SereilWeek = byte.Pop_UInt64()/10000;
           // temInfo.OutWeek = byte.Pop_UInt64()/10000;
        temInfo.SereilWeek = byte.Pop_UInt64();
        temInfo.OutWeek = byte.Pop_UInt64();
        temInfo.Team = byte.Pop_UInt64();
        result.TeamList.push(temInfo);
        }
        return result;
    }
}

export class DBR_Qmd_HistroyItem{
    public timestamp:number; //时间戳 需转换为时间格式  年月日
	public OutWeek:number;//周业绩
	public ComsAll:number;//周返佣
}

export class ReguestComsWeekHistroy{
    public ListCount:number;
    public HistoryList:Array<DBR_Qmd_HistroyItem> = [];
    public read(byte: MyByteArray): ReguestComsWeekHistroy 
    {
        var result: ReguestComsWeekHistroy = new ReguestComsWeekHistroy();
        result.ListCount = byte.Pop_Byte();
        for(let i=0;i<result.ListCount;i++){
            let temInfo:DBR_Qmd_HistroyItem = new DBR_Qmd_HistroyItem();
            temInfo.timestamp = byte.Pop_UInt64();
            // temInfo.OutWeek = byte.Pop_UInt64()/10000;
            temInfo.OutWeek = byte.Pop_UInt64();
            // temInfo.ComsAll = byte.Pop_UInt64();
            var coms = byte.Pop_UInt64();
            // temInfo.ComsAll = coms/10000;
            temInfo.ComsAll = coms;
            result.HistoryList.push(temInfo);
        }
        return result;
    }
}

export class DBR_Qmd_RankItem{
    public cbSelf:number;
	public Rank:number;
	public NickName:string;
	public Coms:number;//总返佣
}

export class DBR_Qmd_ReguestWeekRankinfo{
    public ListCount:number;
    public RankList:Array<DBR_Qmd_RankItem>=[];
    public read(byte: MyByteArray): DBR_Qmd_ReguestWeekRankinfo 
    {
        var result: DBR_Qmd_ReguestWeekRankinfo = new DBR_Qmd_ReguestWeekRankinfo();
        result.ListCount = byte.Pop_Byte();
        for(let i=0;i<result.ListCount;i++){
            let temInfo:DBR_Qmd_RankItem = new DBR_Qmd_RankItem();
            temInfo.cbSelf = byte.Pop_Byte();
            temInfo.Rank = byte.Pop_UInt32();
            temInfo.NickName = byte.Pop_String(32);
            var coms = byte.Pop_UInt64();
            // temInfo.Coms = coms/10000;
            temInfo.Coms = coms;
            result.RankList.push(temInfo);
        }
        return result;
    }
}

export class DBR_Qmd_ReguestGetComsRet{
    public Result:number; //0 失败 1成功 
    public Msg:string; //消息内容
    public read(byte: MyByteArray): DBO_Qmd_Bind_Result 
    {
        var result: DBO_Qmd_Bind_Result = new DBO_Qmd_Bind_Result();
        result.Result = byte.Pop_Byte();
        result.Msg = byte.Pop_String(128);
        return result;
    }
}

export class DBR_Qmd_ComsHistroyItem{
    // public timestamp:number;
	public Coms:number;//返佣
    public OrderStatus:number;//订单状态
    public DateTime:string;
}

export class DBR_Qmd_ReguestGetComsHistroy{
    public ListCount:number;
    public ComsList:Array<DBR_Qmd_ComsHistroyItem>=[];
    public read(byte: MyByteArray): DBR_Qmd_ReguestGetComsHistroy
    {
        var result: DBR_Qmd_ReguestGetComsHistroy = new DBR_Qmd_ReguestGetComsHistroy();
        result.ListCount = byte.Pop_Byte();
        for(let i=0;i<result.ListCount;i++){
            let temInfo:DBR_Qmd_ComsHistroyItem = new DBR_Qmd_ComsHistroyItem();
           // temInfo.Coms = byte.Pop_UInt64();
            var coms = byte.Pop_UInt64();
           // temInfo.Coms = coms/10000;
            temInfo.Coms = coms;
            temInfo.OrderStatus = byte.Pop_Byte();
            temInfo.DateTime = byte.Pop_String(20);
            result.ComsList.push(temInfo);
        }
        return result;
    }
}

export class DBR_Qmd_Config{
    public SerielValue:string;
    public Rate:number;
}

export class DBR_Qmd_ReguestSerielValueConfig{
    public ListCount:number;
    public configList:Array<DBR_Qmd_Config>=[];
    public read(byte: MyByteArray): DBR_Qmd_ReguestSerielValueConfig
    {
        var result: DBR_Qmd_ReguestSerielValueConfig = new DBR_Qmd_ReguestSerielValueConfig();
        result.ListCount = byte.Pop_Byte();
        for(let i=0;i<result.ListCount;i++){
            let temInfo:DBR_Qmd_Config = new DBR_Qmd_Config();
            temInfo.SerielValue = byte.Pop_String(64);
            temInfo.Rate = byte.Pop_UInt64();
            result.configList.push(temInfo);
        }
        return result;
    }
}
