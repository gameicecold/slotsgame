import { _decorator, log } from 'cc';
import { BaseFrame } from "../../../../Script/BaseFrame";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { CMD_Define } from "../../../../Script/Head/CMD_Define";
import { GlobalUserItem, SystemConfig } from "../../../../Script/Model/GlobalUserItem";
import { CMD_Mail_Info, tagMailInfo, CMD_MailStatusResult, CMD_Mail_UpdateStatus } from "../Head/CMD_Mail";


export class MailFrame {
	public _viewFrame = null;
	public mailInfo:CMD_Mail_Info;
	public mailInfoArr:tagMailInfo[]=[];

    private static instance: MailFrame = null;
	/**
	 * 获取实例的静态方法实例
	 */
	public static getInstance(): MailFrame {
		if (null == this.instance) {
			this.instance = new MailFrame();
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

		this.mailInfoArr = [];
		//房间信息
		// ExternalFun.getEventCenter().on("GameMsg", this.onMessageEvent, this);
	}
	
	
    //消息处理
	onMessageEvent(event) {
		if (CMD_Define.MDM_LOGIC_SERVER == event.MainCmdID) {
			// 115--邮件结果
			if (CMD_Define.SUB_MAIL_RESULT_MESSAGE == event.SubCmdID) {
				let  pDataRes: CMD_Mail_Info = new CMD_Mail_Info().read(event.Data);
				log("115--邮件结果：", pDataRes);
				this.mailInfo = pDataRes;
				for(let mi:number=0; mi<pDataRes.wMailCount; mi++){
					let mailData:tagMailInfo = new tagMailInfo().read(event.Data);
					this.mailInfoArr.push(mailData);
				}

				if(SystemConfig.OpenUserMail==0){
					if(pDataRes.bRecordEnd){
						this._viewFrame && this._viewFrame.setMailData(pDataRes, this.mailInfoArr);
					}
				}
            }
            // 116--更新邮件
            else if(CMD_Define.SUB_GET_EMAIL_READ_RESULT == event.SubCmdID){
				let  pDataBuf: CMD_MailStatusResult = new CMD_MailStatusResult().read(event.Data);
				log("116--更新邮件：", pDataBuf);

				GlobalUserItem.setUserDataJson(pDataBuf.szUserDataJson);
				// ExternalFun.getEventCenter().emit("MSG_UPDATE_WEATH");
				if(SystemConfig.OpenUserMail==0){
					this._viewFrame && this._viewFrame.updateMailItem(pDataBuf);
				}
			}
			// 117--推送邮件
			else if(CMD_Define.SUB_MAIL_NEW_MESSAGE==event.SubCmdID){
				log("117--推送邮件");
				if(SystemConfig.OpenUserMail==0){
					// this._viewFrame && this._viewFrame.updateNewMail();
					this._viewFrame && this._viewFrame.onNewMail(true);
				}
			}
        }
	}
	
	// 加载邮件
	public sendMailLoadMessage():void{
		log("send加载邮件");
		this.mailInfoArr = [];
		BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_MAIL_LOAD_MESSAGE);
	}

	// 更新邮件
	// 0--未读  1--已读或已领取  2--已读未领取  4--手动删除或过期（邮件超时）
	public sendMailUpdateStatus(mMailID:number, mMailStatus:number):void{
		log("send更新邮件");
		var _data: CMD_Mail_UpdateStatus = new CMD_Mail_UpdateStatus();
		_data.dwMailID = mMailID;
		_data.cbMailStatus = mMailStatus;
		BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_MAIL_UPDATE_STATUS, _data.toByteArray(), _data.toByteArray().getLength());
	}

}
