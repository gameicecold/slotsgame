import { _decorator, log } from 'cc';
import { BaseFrame } from "../../../../Script/BaseFrame";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { CMD_Define } from "../../../../Script/Head/CMD_Define";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";
import { CMD_GP_SHAREBONUS, CMD_GP_C_SHAREBONUS, CMD_GP_C_BINDSHARE, CMD_GP_C_SHAREMYBONUS, CMD_GP_C_SHAREMYMEMBERS, CMD_GP_C_RANKSELF, CMD_GP_C_RANK, CMD_GP_S_BINDSHARE, CMD_GP_S_SHAREMYBONUS, CMD_GP_S_SHAREMYMEMBERS, CMD_GP_S_SELFRANK, CMD_GP_S_RANK, CMD_GP_OperateResult } from "../Head/CMD_Share";

export class ShareFame {
	public _viewFrame = null;
	public m_shareInfo: CMD_GP_SHAREBONUS = null;


	public myBonusNowPage = 0;
	public myMembersNowPage = 0;
	public billboardNowPage = 0;
	public billboardRankType = 0;

	public selfRank = []
	public rankType = 0
	//实现单例
	//注意，MultiPlatform是要替换成你自己实现的子类 这里没有实际的作用
	private static instance: ShareFame = null;
	/**
	 * 获取实例的静态方法实例
	 * @return
	 *
	 */
	public static getInstance(): ShareFame {
		if (null == this.instance) {
			this.instance = new ShareFame();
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
		this.m_shareInfo = null;

		ExternalFun.getEventCenter().on("GameMsg", this.onMessageEvent, this);
	}


	//发送消息
	//获取自己的分享数据（并自动产生自己的分享码）
	sendGetMyShare() {
		log("获取自己的分享数据");
		var _data: CMD_GP_C_SHAREBONUS = new CMD_GP_C_SHAREBONUS();
		_data.UserID = GlobalUserItem.dwUserID;
		BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_SHARE_GET, _data.toByteArray(), _data.toByteArray().getLength());
	}

	//绑定分享码
	sendBindShare(ShareCode) {
		log("绑定分享码");
		var _data: CMD_GP_C_BINDSHARE = new CMD_GP_C_BINDSHARE();

		log(this.m_shareInfo.shUserID)
		log(ShareCode)

		_data.shUserID = this.m_shareInfo.shUserID;
		_data.shShareCode = ShareCode;
		_data.shbindbonus = 0;
		_data.shbindcashback = 0;
		log("sendBindShare",_data.shUserID)
		log("sendBindShare",_data.shShareCode)

		BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_SHARE_BIND, _data.toByteArray(), _data.toByteArray().getLength());
	}

	//获取自己的分享奖励
	sendGetMyBonus(shPageIndex) {
		log("获取自己的分享奖励");
		this.myBonusNowPage = shPageIndex;
		var _data: CMD_GP_C_SHAREMYBONUS = new CMD_GP_C_SHAREMYBONUS();
		_data.shUserID = this.m_shareInfo.shUserID;
		_data.shPageIndex = shPageIndex;
		_data.shPageCount = 0;
		_data.shRecordCount = 0;
		BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_SHARE_MYBONUS, _data.toByteArray(), _data.toByteArray().getLength());
	}


	//获取自己的下线情况
	sendGetMyMembers(shPageIndex) {
		log("绑定分享码");
		this.myMembersNowPage = shPageIndex;
		var _data: CMD_GP_C_SHAREMYMEMBERS = new CMD_GP_C_SHAREMYMEMBERS();
		_data.shBindCode = this.m_shareInfo.shShareCode;
		_data.shPageIndex = shPageIndex;
		_data.shPageCount = 0;
		_data.shRecordCount = 0;

		log("shBindCode==" + _data.shBindCode);
		log("shBindCode==" + _data.shPageIndex);


		BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_SHARE_MYMEMBERS, _data.toByteArray(), _data.toByteArray().getLength());
	}

	//获取自己的榜单
	sendGetSelfBillboard(type, shPageIndex) {
		log("绑定分享码");
		if (this.selfRank[type] != null) {
			this.sendGetBillboard(type, shPageIndex)
			return;
		}
		this.billboardNowPage = shPageIndex;
		this.billboardRankType = type;
		var _data: CMD_GP_C_RANKSELF = new CMD_GP_C_RANKSELF();
		_data.shUserID = this.m_shareInfo.shUserID;
		_data.shType = type;

		log("_data.shUserID==", _data.shUserID)
		log("_data.shType==", _data.shType)

		// _data.shPageIndex = shPageIndex;
		// _data.shPageCount = 0;
		// _data.shRecordCount = 0;
		BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_SHARE_RANKSELF, _data.toByteArray(), _data.toByteArray().getLength());
	}
	//获取总榜单
	sendGetBillboard(type, shPageIndex) {
		log("绑定分享码");
		log("SUB_SHARE_RANKSELF3333")

		this.billboardNowPage = shPageIndex;
		var _data: CMD_GP_C_RANK = new CMD_GP_C_RANK();
		_data.shUserID = this.m_shareInfo.shUserID;
		_data.shType = type;
		_data.shPageIndex = shPageIndex;
		_data.shPageCount = 0;
		_data.shRecordCount = 0;
		log("SUB_SHARE_RANKSELF4444")

		BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_SHARE_RANK, _data.toByteArray(), _data.toByteArray().getLength());
	}


	//消息处理
	onMessageEvent(event) {
		if (CMD_Define.MDM_LOGIC_SERVER == event.MainCmdID) {
			//分享
			log("分享" + event.SubCmdID);
			if (CMD_Define.SUB_SHARE_GET == event.SubCmdID) {
				log("取自己的分享数据" );
				//获取自己的分享数据（并自动产生自己的分享码）
				var pDataBuf: CMD_GP_SHAREBONUS = new CMD_GP_SHAREBONUS();
				this.m_shareInfo = pDataBuf.read(event.Data);
				this._viewFrame.setMyCode();


			} else if (CMD_Define.SUB_SHARE_BIND == event.SubCmdID) {
				var pBindBuf: CMD_GP_S_BINDSHARE = new CMD_GP_S_BINDSHARE();
				let info = pBindBuf.read(event.Data);
				log("SUB_SHARE_BIND")

				log(info)
				log(info.shbindcashback)
				if (info.shbindcashback > 3000) {
					this._viewFrame.hideSureBtn()
					GlobalUserItem.TDOnEvent("Invite_bind_sucess");
					ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("shareFrame_str1"));
				} else {
					switch (info.shbindcashback) {
						case 0:
							this._viewFrame.hideSureBtn()
							GlobalUserItem.TDOnEvent("Invite_bind_sucess");
	
							ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("shareFrame_str1"));
							break;
						case 1:
							ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("shareFrame_str2"));
							break;
						case 2:
							ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("shareFrame_str3"));
							break;
	
						case 3:
							ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("shareFrame_str4"));
							break;
						case 4:
							ExternalFun.getToastLayer().showToast(2,GlobalLanText.getStr("shareFrame_str5"));
							break;
	
						default:
							break;
					}
				}
			

				// info.shbindcashback
			} else if (CMD_Define.SUB_SHARE_MYBONUS == event.SubCmdID) {
				log("SUB_SHARE_MYBONUS")

				var pMyBonusBuf: CMD_GP_S_SHAREMYBONUS = new CMD_GP_S_SHAREMYBONUS();
				let info = pMyBonusBuf.read(event.Data);
				// this.myBonusLength = info.shRecordCount
				// if (info.shCurPageRecordCount == 0) {
				// 	return;
				// }
				this._viewFrame.updateMyBonusList(this.myBonusNowPage, this._viewFrame.myBonusContent, info);


			} else if (CMD_Define.SUB_SHARE_MYMEMBERS == event.SubCmdID) {
				var pMyMenbersBuf: CMD_GP_S_SHAREMYMEMBERS = new CMD_GP_S_SHAREMYMEMBERS();
				let info = pMyMenbersBuf.read(event.Data);
				// this.myMembersLength = info.shRecordCount
				// if (info.shCurPageRecordCount == 0) {
				// 	return;
				// }
				this._viewFrame.updateReFerralList(this.myMembersNowPage, this._viewFrame.referralContent, info);
			} else if (CMD_Define.SUB_SHARE_RANKSELF == event.SubCmdID) {
				var pSelfRanksBuf: CMD_GP_S_SELFRANK = new CMD_GP_S_SELFRANK();
				let info = pSelfRanksBuf.read(event.Data);
				// this.myMembersLength = info.shRecordCount
				// log("获取自己的分享数据 shList====" + info.shList[0].UserID)
				// if (info.shCurPageRecordCount == 0) {
				// 	return;
				// }
				this.rankType = info.shList[0].Type
				this.selfRank[this.rankType] = info.shList[0]

				this.sendGetBillboard(this.rankType, this.billboardNowPage)
				// this._viewFrame.updateBillBoardList(this.billboardNowPage, this._viewFrame.billboardContent, info);
			}
			else if (CMD_Define.SUB_SHARE_RANK == event.SubCmdID) {
				log("SUB_SHARE_RANKSELF555")

				var pRankBuf: CMD_GP_S_RANK = new CMD_GP_S_RANK();
				let info = pRankBuf.read(event.Data);
				// this.myMembersLength = info.shRecordCount
				log("SUB_SHARE_RANKSEL666")

				this._viewFrame.updateBillBoardList(this.billboardNowPage, this._viewFrame.billboardContent, info, this.rankType);
			}
			else if (CMD_Define.SUB_INSURE_OPEARATE_RESULT == event.SubCmdID) {
				var pModifyResult: CMD_GP_OperateResult = new CMD_GP_OperateResult()
				var result = pModifyResult.read(event.Data);
				log("cccc", result.wSubCmdID);

				if (result.wSubCmdID == CMD_Define.SUB_SHARE_RANK) {
					log("CMD_GP_OperateResult")
					this.sendGetBillboard(this.billboardRankType, this.billboardNowPage)

					//进入银行界面
					// if (0 == result.cbCode && this._viewFrame && this._viewFrame.openBankSuccess) {
					// 	this._viewFrame.openBankSuccess();
					// }
					// else {
					// 	//ExternalFun.getToastLayer().showToast(2, result.szDescribeString);
					// }
					// return;
				} else if (result.wSubCmdID == CMD_Define.SUB_SHARE_RANKSELF) {
					this.sendGetBillboard(this.billboardRankType, this.billboardNowPage)
				} else if (result.wSubCmdID == CMD_Define.SUB_SHARE_BIND) {

					switch (result.cbCode) {
						case 0:
							this._viewFrame.hideSureBtn()
							ExternalFun.getToastLayer().showToast(2,  GlobalLanText.getStr("shareFrame_str6"));
							break;
						case 1:
							ExternalFun.getToastLayer().showToast(2, result.szDescribeString);
							break;
						case 2:
							ExternalFun.getToastLayer().showToast(2, result.szDescribeString);
							break;
	
						case 3:
							ExternalFun.getToastLayer().showToast(2, result.szDescribeString);
							break;
						case 4:
							ExternalFun.getToastLayer().showToast(2, result.szDescribeString);
												break;
	
						default:
							break;
					}
					// if (result.cbCode  == 4) {
					// 	ExternalFun.getToastLayer().showToast(2, result.szDescribeString);
					// } else{
					// 	this._viewFrame.hideSureBtn()
					// 	ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("shareFrame_str6"));
					// }
				
				}
				// if (0 == result.cbCode) //成功
				// {
				// 	//密码修改成功回调
				// 	if (this._viewFrame && this._viewFrame.modifyBankPassResult) {
				// 		this._viewFrame.modifyBankPassResult();
				// 	}
				// }

			}



		}
	}


}
