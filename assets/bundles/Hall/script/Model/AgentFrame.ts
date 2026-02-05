import { _decorator, log } from 'cc';
import { BaseFrame } from "../../../../Script/BaseFrame";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { CMD_Define } from "../../../../Script/Head/CMD_Define";
import { DBR_Qmd_ReguestGetComsHistroy,DBO_Qmd_Bind_Result, DBR_Qmd_Bind, DBR_Qmd_ReguestAgentCollect, DBR_Qmd_ReguestChildAgentInfo, DBR_Qmd_ReguestGetComsRet, DBR_Qmd_ReguestUserID, DBR_Qmd_ReguestWeekRankinfo, ReguestComsWeekHistroy, DBR_Qmd_ReguestSerielValueConfig } from "../Head/CMD_Agent";
import { CMD_Hall_Define } from "../Head/CMD_Hall_Define";


export class AgentFrame{
    private static  instance: AgentFrame = null;
    public static getInstance(): AgentFrame {
		if (null == this.instance) {
			this.instance = new AgentFrame();
			this.instance.onInitData()
		}
		return this.instance;
    }
    //初始化数据
	onInitData() {
		//房间信息

		// ExternalFun.getEventCenter().on("GameMsg", this.onMessageEvent, this);
    }
    
    //转换
    getExchangeNum(num){
        // var ensum:number = num/10000;
        var ensum:number = num;
        return ensum;
    }

    //blind
    sendBindID(agentGameId,meuserId){
        var _data: DBR_Qmd_Bind = new DBR_Qmd_Bind();
        _data.dwUserID = meuserId;
        _data.ParentGameID = agentGameId;
        BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVER, CMD_Hall_Define.SUB_AGENT_QMD_BIND,_data.toByteArray(),_data.toByteArray().getLength());
    }

    //info
    sendAgentInfo(userId){
        var _data: DBR_Qmd_ReguestUserID = new DBR_Qmd_ReguestUserID();
        _data.dwUserID = userId;
        BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVER, CMD_Hall_Define.SUB_AGENT_QMD_INFO,_data.toByteArray(),_data.toByteArray().getLength());
    }

    //team
    sendTeam(userId){
        var _data: DBR_Qmd_ReguestUserID = new DBR_Qmd_ReguestUserID();
        _data.dwUserID = userId;
        BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVER, CMD_Hall_Define.SUB_AGENT_QMD_CHILD,_data.toByteArray(),_data.toByteArray().getLength());
    }

    //每周历史返佣信息
    sendHistory(userId){
        var _data: DBR_Qmd_ReguestUserID = new DBR_Qmd_ReguestUserID();
        _data.dwUserID = userId;
        BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVER, CMD_Hall_Define.SUB_AGENT_QMD_WEEKCOMSHISTROY,_data.toByteArray(),_data.toByteArray().getLength());
    }

    //榜单（本周获得佣金的排行榜）
    sendRank(userId){
        var _data: DBR_Qmd_ReguestUserID = new DBR_Qmd_ReguestUserID();
        _data.dwUserID = userId;
        BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVER, CMD_Hall_Define.SUB_AGENT_QMD_RANKLIST,_data.toByteArray(),_data.toByteArray().getLength());
    }
    //领取
    sendGain(userId){
        var _data: DBR_Qmd_ReguestUserID = new DBR_Qmd_ReguestUserID();
        _data.dwUserID = userId;
        BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVER, CMD_Hall_Define.SUB_AGENT_QMD_GETCOMS,_data.toByteArray(),_data.toByteArray().getLength());
    }
    //领取根据订单
    sendGain_orderlist(userId){
        var _data: DBR_Qmd_ReguestUserID = new DBR_Qmd_ReguestUserID();
        _data.dwUserID = userId;
        BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVER, CMD_Hall_Define.SUB_AGENT_QMD_GETCOMS_ORDERLIST,_data.toByteArray(),_data.toByteArray().getLength());
    }

    //流水业绩配置
    sendSERIEL_CONFIG(userId){
        var _data: DBR_Qmd_ReguestUserID = new DBR_Qmd_ReguestUserID();
        _data.dwUserID = userId;
        BaseFrame.getInstance().SendData(CMD_Hall_Define.MDM_LOGIC_SERVER, CMD_Hall_Define.SUB_AGENT_QMD_SERIEL_CONFIG,_data.toByteArray(),_data.toByteArray().getLength());
    }

    public _agentInfo:DBR_Qmd_ReguestAgentCollect = null;
    onMessageEvent(event) {
        log("fsdedsfef");
		if (CMD_Hall_Define.MDM_LOGIC_SERVER == event.MainCmdID) {
            if (CMD_Hall_Define.DBO_AGENT_QMD_BIND == event.SubCmdID){
                let pDataBuf: DBO_Qmd_Bind_Result = new DBO_Qmd_Bind_Result();
                let info:DBO_Qmd_Bind_Result = pDataBuf.read(event.Data);
                log("DBO_AGENT_QMD_BIND:",info);
                ExternalFun.getEventCenter().emit("Agent_Blind",info);
            }else if(CMD_Hall_Define.DBO_AGENT_QMD_INFO == event.SubCmdID){
                let pDataBuf: DBR_Qmd_ReguestAgentCollect = new DBR_Qmd_ReguestAgentCollect();
                let info:DBR_Qmd_ReguestAgentCollect = pDataBuf.read(event.Data);
                log("DBO_AGENT_QMD_INFO:",info);
                this._agentInfo = info;
                ExternalFun.getEventCenter().emit("Agent_Info",info);
            }else if(CMD_Hall_Define.SUB_RET_AGENT_QMD_CHILD == event.SubCmdID){
                let pDataBuf: DBR_Qmd_ReguestChildAgentInfo = new DBR_Qmd_ReguestChildAgentInfo();
                let info:DBR_Qmd_ReguestChildAgentInfo = pDataBuf.read(event.Data);
                log("SUB_RET_AGENT_QMD_CHILD:",info);
                ExternalFun.getEventCenter().emit("Agent_Team",info);
            }else if(CMD_Hall_Define.SUB_RET_AGENT_QMD_WEEKCOMSHISTROY == event.SubCmdID){
                let pDataBuf: ReguestComsWeekHistroy = new ReguestComsWeekHistroy();
                let info:ReguestComsWeekHistroy = pDataBuf.read(event.Data);
                log("SUB_RET_AGENT_QMD_WEEKCOMSHISTROY:",info);
                ExternalFun.getEventCenter().emit("Agent_History",info);
            }else if(CMD_Hall_Define.SUB_RET_AGENT_QMD_RANKLIST == event.SubCmdID){
                let pDataBuf: DBR_Qmd_ReguestWeekRankinfo = new DBR_Qmd_ReguestWeekRankinfo();
                let info:DBR_Qmd_ReguestWeekRankinfo = pDataBuf.read(event.Data);
                log("SUB_RET_AGENT_QMD_RANKLIST:",info);
                ExternalFun.getEventCenter().emit("Agent_Rank",info);
            }else if(CMD_Hall_Define.SUB_RET_AGENT_QMD_GETCOMS == event.SubCmdID){
                let pDataBuf: DBR_Qmd_ReguestGetComsRet = new DBR_Qmd_ReguestGetComsRet();
                let info:DBR_Qmd_ReguestGetComsRet = pDataBuf.read(event.Data);
                log("SUB_RET_AGENT_QMD_GETCOMS:",info);
                ExternalFun.getEventCenter().emit("Agent_Gain",info);
            }else if(CMD_Hall_Define.SUB_RET_AGENT_QMD_GETCOMS_ORDERLIST == event.SubCmdID){
                let pDataBuf: DBR_Qmd_ReguestGetComsHistroy = new DBR_Qmd_ReguestGetComsHistroy();
                let info:DBR_Qmd_ReguestGetComsHistroy = pDataBuf.read(event.Data);
                log("SUB_RET_AGENT_QMD_GETCOMS_ORDERLIST:",info);
                ExternalFun.getEventCenter().emit("Agent_OrderList",info);
            }else if(CMD_Hall_Define.SUB_RET_AGENT_QMD_SERIEL_CONFIG == event.SubCmdID){
                let pDataBuf: DBR_Qmd_ReguestSerielValueConfig = new DBR_Qmd_ReguestSerielValueConfig();
                let info:DBR_Qmd_ReguestSerielValueConfig = pDataBuf.read(event.Data);
                ExternalFun.getEventCenter().emit("Agent_Seriel_Config",info); 
                log("SUB_RET_AGENT_QMD_SERIEL_CONFIG:",info);
                
            }
        }
    }
    ////////////api点击优化 改成一段时间获取服务器数据//////////

}
