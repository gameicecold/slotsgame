
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { log } from "cc";
import { BaseFrame } from "../BaseFrame";
import { ExternalFun } from "../External/ExternalFun";
// import { CMD_GP_OperateResult } from "../Head/CMD_Bank";
import { CMD_Define } from "../Head/CMD_Define";
import { CMD_GP_PropertyBuy, CMD_GP_PropertyQuery, CMD_PropertyTrumpet, CMD_GP_PropertyBuyResult, CMD_GP_PropertyQueryResult, tagPropertyPaket, CMD_PropertyTrumpetResult, DBO_SysMessageResult, CMD_PMDResult, CMD_CS_S_Trumpet, tagGameSenceTime, tagServerGameRecord } from "../Head/CMD_Property";
import { GlobalUserItem, SystemConfig } from "./GlobalUserItem";


export class PropertyFrame 
{
	public _viewFrame = null;
	private m_bIsItemFlish = false;

	public m_listMyProperty = [];		//我的背包道具



	//实现单例
	//注意，MultiPlatform是要替换成你自己实现的子类 这里没有实际的作用
	private static  instance: PropertyFrame = null;
    /**
     * 获取实例的静态方法实例
     * @return
     *
     */
	public static getInstance(): PropertyFrame {
		if (null == this.instance) {
			this.instance = new PropertyFrame();
			this.instance.onInitData()
		}
		return this.instance;
	}

	public constructor() {
	}

	public setViewFrame(viewFrame: any) {
		this._viewFrame = viewFrame
	}

	public getViewFrame(): any {
		return this._viewFrame;
	}

	//初始化数据
	onInitData() {
		this._viewFrame = null;

		//房间信息
		// ExternalFun.getEventCenter().on("GameMsg", this.onMessageEvent, this);
	}

	//发送消息

	//发送购买道具
	sendBuyProperty(id:number, count:number,cbUseKind:number = 0) 
	{
		log("发送购买");
		var _data: CMD_GP_PropertyBuy = new CMD_GP_PropertyBuy();
		_data.dwPropID = id;
		_data.cbUseKind = cbUseKind;
		_data.dwPropertyCount = count;

		BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_PROPERIY_SERVICE, CMD_Define.SUB_PROPERTY_BUY, _data.toByteArray(), _data.toByteArray().getLength());
	}

	//发送道具查询
	sendChecKProperty(id:number) 
	{
		log("发送查询");
		var _data: CMD_GP_PropertyQuery = new CMD_GP_PropertyQuery();
		_data.dwPropID = id;

		BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_PROPERIY_SERVICE, CMD_Define.SUB_QUERY_BACKPACKET, _data.toByteArray(), _data.toByteArray().getLength());
	}

	//用户喇叭
	sendTrumpet(strContent:string) 
	{
		log("用户喇叭");
		var _data: CMD_PropertyTrumpet = new CMD_PropertyTrumpet();
		_data.TrumpetColor = 0;
		_data.szTrumpetContent = strContent;

		BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_PROPERIY_SERVICE, CMD_Define.SUB_PROPERTY_TRUMPET, _data.toByteArray(), _data.toByteArray().getLength());
	}

	//消息处理
	onMessageEvent(event) {
		if (CMD_Define.MDM_LOGIC_PROPERIY_SERVICE == event.MainCmdID) 
		{
			//购买结果
			if (CMD_Define.SUB_PROPERTY_BUY_RESULT == event.SubCmdID) 
			{
				var pPropBuyBuff:CMD_GP_PropertyBuyResult = new CMD_GP_PropertyBuyResult();
				var pBuyInfo = pPropBuyBuff.read(event.Data);

				//刷新数目
				//用常驻节点做消息分发
				ExternalFun.getEventCenter().emit("MSG_UPDATE_PROPERTY", {Kind:pBuyInfo.dwPropID, Count:pBuyInfo.dwPropertyCount});	

				//通知大厅更新
				GlobalUserItem.lUserInsure = pBuyInfo.lInsureScore;
				GlobalUserItem.lDiamond = pBuyInfo.lDiamond;
				ExternalFun.getEventCenter().emit("MSG_UPDATE_WEATH");
				
				ExternalFun.getToastLayer().showToast(2, pBuyInfo.szNotifyConteng);

			}
			else if(CMD_Define.SUB_QUERY_BACKPACKET_RESULT == event.SubCmdID)
			{
				var pPropBuff:CMD_GP_PropertyQueryResult = new CMD_GP_PropertyQueryResult();
				var pPropInfo = pPropBuff.read(event.Data);

				var itemCount = pPropInfo.dwItemCount;

				for(var i = 0; i < itemCount; i ++)
				{
					var pBagPropBuff:tagPropertyPaket = new tagPropertyPaket();
					var pBagPropInfo = pBagPropBuff.read(event.Data);

					this.m_listMyProperty[pBagPropInfo.dwPropID] = pBagPropInfo.dwPropertyCount;
				}

				//刷新数据
				if(this._viewFrame && this._viewFrame.updataProperty)
				{
					this._viewFrame.updataProperty();
				}
			}
			else if(CMD_Define.SUB_PROPERTY_TRUMPET_RESULT == event.SubCmdID)
			{
				// var pTrumpetResult:CMD_PropertyTrumpetResult = new CMD_PropertyTrumpetResult()
				// var resultTrumpet = pTrumpetResult.read(event.Data);
				// log(result);

				// if(0 != resultTrumpet.lErrorCode) //失败
				// {
				// 	ExternalFun.getToastLayer().showToast(2, resultTrumpet.szDescribeString);
				// }
				// else
				// {
				// 	//用常驻节点做消息分发
				// 	ExternalFun.getEventCenter().emit("MSG_UPDATE_PROPERTY", {Kind:306, Count:resultTrumpet.dwPropCount});	
				// }
			}

		}
		else if (CMD_Define.MDM_LOGIC_SERVER == event.MainCmdID) 
		{
			if(CMD_Define.SUB_INSURE_OPEARATE_RESULT == event.SubCmdID)
			{
				// var pResult:CMD_GP_OperateResult = new CMD_GP_OperateResult()
				// var result = pResult.read(event.Data);
				// log(result);

				// if(0 != result.cbCode) //失败
				// {
				// 	ExternalFun.getToastLayer().showToast(2, result.szDescribeString);
				// }
			}else if(CMD_Define.SUB_SYSMESSAGE_RESULT == event.SubCmdID){
				let data:DBO_SysMessageResult = new DBO_SysMessageResult().read(event.Data);
				log("SUB_SYSMESSAGE_RESULT:"+data.szSysContent);
				ExternalFun.getEventCenter().emit("NOTICE_RESULT",data);

			}else if(CMD_Define.SUB_SEND_MOVIE_MESSAGE  == event.SubCmdID){
				let data:CMD_PMDResult = new CMD_PMDResult().read(event.Data);
				ExternalFun.getEventCenter().emit("MSG_PMD_RESULT",data);
			}	
		}
		else if (CMD_Define.MDM_CS_MESSAGE_BATCH == event.MainCmdID) 
		{
			if(CMD_Define.SUB_CS_S_MESSAGE_TRUMPET == event.SubCmdID)
			{
				var pTrumpet:CMD_CS_S_Trumpet = new CMD_CS_S_Trumpet()
				var trumInfo = pTrumpet.read(event.Data);
				log(trumInfo);

				trumInfo.bTrumpType = 0;
				trumInfo.nShowCount = 2;

				//显示喇叭
				if(this._viewFrame && this._viewFrame.updateUserTrumpet)
				{
					this._viewFrame.updateUserTrumpet(trumInfo);
				}
				//通知大厅有新消息
				ExternalFun.getEventCenter().emit("MSG_USER_TRUMPET", {type:0, info:trumInfo});
			}

			else if(CMD_Define.SUB_CS_S_MAIL_MESSAGE == event.SubCmdID){
				log("MSG_USER_NEWMAIL");
				if(SystemConfig.OpenUserMail==0){
					//通知大厅有新邮件
					ExternalFun.getEventCenter().emit("MSG_USER_NEWMAIL", true);
				}
				
			}
			// 游戏场景
			else if(CMD_Define.SUB_CS_S_GAME_SCENE==event.SubCmdID){
				let data:tagGameSenceTime = new tagGameSenceTime().read(event.Data);
				log("===========GAME_SCEN==data:", data);
				for(let mi:number=0; mi<GlobalUserItem.hallGameRecord.length; mi++){
					if(GlobalUserItem.hallGameRecord[mi].wServerID == data.wServerID){
						GlobalUserItem.hallGameRecord[mi].cbGameStatus = data.cbGameSence;
						GlobalUserItem.hallGameRecord[mi].cbTimeLeave = data.cbTime;
						break;
					}
				}
				//通知大厅路单有更新
				ExternalFun.getEventCenter().emit("MSG_HALL_UPDATE_ROAD", data.wServerID);
			}
			// 游戏记录
			else if(CMD_Define.SUB_CS_S_GAME_RECORD==event.SubCmdID){
				let data:tagServerGameRecord = new tagServerGameRecord().read(event.Data);
				// log("===========GAME_RECORD==data:", data);
				for(let mi:number=0; mi<GlobalUserItem.hallGameRecord.length; mi++){
					if(GlobalUserItem.hallGameRecord[mi].wServerID == data.wServerID){
						GlobalUserItem.hallGameRecord[mi].serverRecord.push(data);
						break;
					}
				}
				//通知大厅路单有更新
				ExternalFun.getEventCenter().emit("MSG_HALL_UPDATE_ROAD", true);
			}
		}
	}

}
