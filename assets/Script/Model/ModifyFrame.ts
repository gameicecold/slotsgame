/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
// import { BaseFrame } from "../BaseFrame";
// import { ExternalFun } from "../External/ExternalFun";
// import { CMD_GP_OperateResult } from "../Head/CMD_Bank";
// import { CMD_Define } from "../Head/CMD_Define";
// import { CMD_GP_RealAuth, CMD_GP_UserModifyNick, CMD_GP_UserModifyFaceInfo, CMD_GP_UserModifySign, CMD_GP_ScoreResult, CMD_GP_UserModifyNick_REsult, CMD_GP_UserModifyFace_REsult, CMD_GP_UserModifySign_REsult } from "../Head/CMD_UserServer";
// import { GameFrameEngine } from "./GameFrameEngine";
// import { GlobalUserItem } from "./GlobalUserItem";
// 
// 
// 
// export class ModifyFrame 
// {
// 	public _viewFrame = null;
// 
// 	//实现单例
// 	//注意，MultiPlatform是要替换成你自己实现的子类 这里没有实际的作用
// 	private static instance: ModifyFrame = null;
//     /**
//      * 获取实例的静态方法实例
//      * @return
//      *
//      */
// 	public static getInstance(): ModifyFrame {
// 		if (null == this.instance) {
// 			this.instance = new ModifyFrame();
// 			this.instance.onInitData()
// 		}
// 		return this.instance;
// 	}
// 
// 	public constructor() {
// 	}
// 
// 	public setViewFrame(viewFrame: any) {
// 		this._viewFrame = viewFrame
// 	}
// 
// 	public getViewFrame(): any {
// 		return this._viewFrame;
// 	}
// 
// 	//初始化数据
// 	onInitData() {
// 		this._viewFrame = null;
// 
// 		//房间信息
// 		// ExternalFun.getEventCenter().on("GameMsg", this.onMessageEvent, this);
// 	}
// 
// 	//发送消息
// 	//发送实名认证
// 	sendSetRealAuth(strName:string, strIDcode:string) 
// 	{
// 		cc.log("发送实名认证");
// 		var _data: CMD_GP_RealAuth = new CMD_GP_RealAuth();
// 		_data.szRealName = strName;
// 		_data.szPassPortID = strIDcode;
// 		BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_REAL_AUTH, _data.toByteArray(), _data.lDataLenth);
// 	}
// 
// 	//发送修改昵称
// 	sendModifyNick(strNick:string, bUseProp:boolean)
// 	{
// 		var _data: CMD_GP_UserModifyNick = new CMD_GP_UserModifyNick();
// 		_data.bUseProp = bUseProp;
// 		_data.szNickName = strNick;
// 		BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_USER_MODIFY_USERNICK, _data.toByteArray(), _data.lDataLenth);
// 	}
// 
// 	//发送修改头像
// 	sendModifyFace(faceID:number)
// 	{
// 		var _data: CMD_GP_UserModifyFaceInfo = new CMD_GP_UserModifyFaceInfo();
// 		_data.wFaceID = faceID;
// 		BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_USER_MODIFY_FACE, _data.toByteArray(), _data.lDataLenth);
// 	}
// 
// 	//发送修改签名
// 	sendModifySign(strSign:string)
// 	{
// 		var _data: CMD_GP_UserModifySign = new CMD_GP_UserModifySign();
// 		_data.szSign = strSign;
// 		BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_USER_MODIFY_UNDERWRITE, _data.toByteArray(), _data.lDataLenth);
// 	}
// 
// 	//消息处理
// 	onMessageEvent(event) {
// 		if (CMD_Define.MDM_LOGIC_SERVER == event.MainCmdID) 
// 		{
// 			//操作成功 
// 			if (CMD_Define.SUB_SCORE_RESULT == event.SubCmdID) 
// 			{
// 				var pDataBuf: CMD_GP_ScoreResult = new CMD_GP_ScoreResult();
// 				var info  = pDataBuf.read(event.Data);
// 
// 				//更新财富
// 				GlobalUserItem.lDiamond = info.lUserDiamond;
// 				GlobalUserItem.lUserScore = info.lUserSCore;
// 				GlobalUserItem.lUserInsure = info.lUserInsure;
// 				GlobalUserItem.nAwardsTickets = info.nAwardTicket;
// 
// 				ExternalFun.getEventCenter().emit("SUB_SCORE_RESULT");
// 
// 				ExternalFun.getToastLayer().showToast(2, info.szNotifyContent);
// 		
// 			}
// 			else if(CMD_Define.SUB_INSURE_OPEARATE_RESULT == event.SubCmdID)
// 			{
// 				var pBuf: CMD_GP_OperateResult = new CMD_GP_OperateResult();
// 				var result  = pBuf.read(event.Data);
// 
// 				if(0 == result.cbCode) //成功
// 				{
// 				
// 				}
// 				else
// 				{
// 					cc.log(result.szDescribeString);
// 					ExternalFun.getToastLayer().showToast(2, result.szDescribeString);
// 				}
// 			}
// 			//修改昵称结果
// 			else if(CMD_Define.SUB_USER_RESULT_NICK == event.SubCmdID)
// 			{
// 				var pNickInfo:CMD_GP_UserModifyNick_REsult = new CMD_GP_UserModifyNick_REsult();
// 				var nickInfo  = pNickInfo.read(event.Data);
// 				GlobalUserItem.TDOnEvent("user_nickname_sucess");
// 
// 				GlobalUserItem.szNickName = nickInfo.szNickName;
// 
// 				ExternalFun.getToastLayer().showToast(2, "Nickname modified！");
// 				
// 				//通知更新
// 				ExternalFun.getEventCenter().emit("MSG_NICK_MODIFY", {nickName:nickInfo.szNickName});
// 			}
// 			else if(CMD_Define.SUB_USER_RESULT_FACE == event.SubCmdID)
// 			{
// 				cc.log("SUB_USER_RESULT_FACE");
// 				var pFaceInfo: CMD_GP_UserModifyFace_REsult  = new CMD_GP_UserModifyFace_REsult();
// 				var faceInfo  = pFaceInfo.read(event.Data);
// 
// 				GlobalUserItem.wFaceID = faceInfo.wFaceID;
// 
// 				//--林
// 				//ExternalFun.getToastLayer().showToast(2, "头像已修改！");
// 				ExternalFun.getToastLayer().showToast(2, "switch successful！");
// 				//通知更新
// 				ExternalFun.getEventCenter().emit("MSG_FACE_MODIFY", {faceID:faceInfo.wFaceID});
// 			}
// 			else if(CMD_Define.SUB_USER_RESULT_UNDERWRITE == event.SubCmdID)
// 			{
// 				var pSignInfo: CMD_GP_UserModifySign_REsult  = new CMD_GP_UserModifySign_REsult();
// 				var signInfo  = pSignInfo.read(event.Data);
// 
// 				GlobalUserItem.szSign = signInfo.szSign;
// 				if(GameFrameEngine.getInstance().GetMeUserItem())
// 				{ 
// 					GameFrameEngine.getInstance().GetMeUserItem().szSign = GlobalUserItem.szSign;
// 				}
// 
// 				//ExternalFun.getToastLayer().showToast(2, "个性签名已修改！");
// 				//通知更新
// 				ExternalFun.getEventCenter().emit("MSG_SIGN_MODIFY");
// 			}
// 		}
// 	}
// 
// }
