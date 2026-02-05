import { _decorator, log } from 'cc';
import { BaseFrame } from "../../../../Script/BaseFrame";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { CMD_Define } from "../../../../Script/Head/CMD_Define";
import { CMD_GP_PropertyBuy, CMD_GP_PropertyBuyResult } from "../../../../Script/Head/CMD_Property";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";



export class ShopDetailFrame 
{
	public _viewFrame = null;

	//实现单例
	//注意，MultiPlatform是要替换成你自己实现的子类 这里没有实际的作用
	private static  instance: ShopDetailFrame = null;
    /**
     * 获取实例的静态方法实例
     * @return
     *
     */
	public static getInstance(): ShopDetailFrame {
		if (null == this.instance) {
			this.instance = new ShopDetailFrame();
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

	onDisable(): void {
		ExternalFun.getEventCenter().targetOff(this);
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

	//消息处理
	onMessageEvent(event) {
		if (CMD_Define.MDM_LOGIC_PROPERIY_SERVICE == event.MainCmdID) 
		{
			//购买结果
			if (CMD_Define.SUB_PROPERTY_BUY_RESULT == event.SubCmdID) 
			{
				var pPropBuff:CMD_GP_PropertyBuyResult = new CMD_GP_PropertyBuyResult();
				var pPropInfo = pPropBuff.read(event.Data);

				//刷新数目
				//用常驻节点做消息分发
				ExternalFun.getEventCenter().emit("MSG_UPDATE_PROPERTY", {Kind:pPropInfo.dwPropID, Count:pPropInfo.dwPropertyCount});	

				//通知大厅更新
				GlobalUserItem.lUserInsure = pPropInfo.lInsureScore;
				GlobalUserItem.lDiamond = pPropInfo.lDiamond;
				ExternalFun.getEventCenter().emit("MSG_UPDATE_WEATH");
				
				ExternalFun.getToastLayer().showToast(2, pPropInfo.szNotifyConteng);

			}
			else if(CMD_Define.SUB_CHECKIN_RESULT == event.SubCmdID)
			{
			
			}
		}
	}

}
