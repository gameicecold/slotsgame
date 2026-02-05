// import { _decorator, s } from 'cc';
// import { BaseFrame } from "../BaseFrame";
// import { ExternalFun } from "../External/ExternalFun";
// import { md5 } from "../External/md5";
// import GameTool from "../Game/GameTool";
// import { CMD_GP_UserInsureInfo, CMD_GP_UserEnableInsure, CMD_GP_UserSaTScore, CMD_GR_C_SaveScoreReqiest, CMD_GR_C_TakeScoreReqiest, CMD_GP_UserTransferScore, CMD_GP_ModifyInsurePass, CMD_GP_CheckInsurePass, CMD_GP_UserInsureEnableResult, CMD_GP_IndividuaResult, CMD_GP_UserInsureFailure, CMD_GP_OperateResult, CMD_FIRSTPAY_SC, CMD_GR_S_UserInsureSus } from "../Head/CMD_Bank";
// import { CMD_Define } from "../Head/CMD_Define";
// import { GlobalUserItem, LogonInfo } from "./GlobalUserItem";

// export class BankFrame {
// 	public _viewFrame = null;
// 	public m_bankInfo: CMD_GP_UserInsureInfo = null;
// 	public m_bankPass: string = "";
// //	//实现单例
// //	//注意，MultiPlatform是要替换成你自己实现的子类 这里没有实际的作用
// 	private static instance: BankFrame = null;
// //	/**
// //	 * 获取实例的静态方法实例
// //	 * @return
// //	 *
// //	 */
// 	public static getInstance(): BankFrame {
//         // if (null == this.instance) {
//         // this.instance = new BankFrame();
//         // this.instance.onInitData()
//         // }
//         // return this.instance;
// 	}
// 	public constructor() {
// 	}
// 	public setViewFrame(viewFrame: any) {
//         // this._viewFrame = viewFrame
// 	}
// 	public getViewFrame(): any {
//         // return this._viewFrame;
// 	}
// //	//初始化数据
// 	onInitData() {
//         // this._viewFrame = null;
//         // this.m_bankInfo = null;

// //		//房间信息
// //		// 暂时屏蔽
// //		// ExternalFun.getEventCenter().on("GameMsg", this.onMessageEvent, this);
// 	}
// //	//发送消息
// //	//查询银行信息
// 	sendGetBankInfo() {
//         // cc.log("查询银行信息");

//         // BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_QUERY_INSURE_INFO);
// 	}
// //	//发送开通银行
// 	sendOpenBank(password: string) {
//         // var _data: CMD_GP_UserEnableInsure = new CMD_GP_UserEnableInsure();
//         // _data.szInsurePass = new md5().hex_md5(password);
//         // BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_INSURE_ENABLE, _data.toByteArray(), _data.toByteArray().getLength());
// 	}
// //	//发送存取款(大厅)
// 	sendSaveOrTake(type: number, score: number, password: string) {
//         // var _data: CMD_GP_UserSaTScore = new CMD_GP_UserSaTScore();
//         // _data.bSvaeOrTake = type;
//         // _data.lOpScore = score;
//         // _data.szPassword = new md5().hex_md5(password);
//         // BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_INSURE_SAT_SCORE, _data.toByteArray(), _data.toByteArray().getLength());
// 	}
// //	//发送存款(游戏)
// 	sendGameSave(score: number) {
//         // var _data: CMD_GR_C_SaveScoreReqiest = new CMD_GR_C_SaveScoreReqiest();
//         // _data.lSaveScore = score;
//         // BaseFrame.getInstance().SendData(CMD_Define.MDM_GR_INSURE, CMD_Define.SUB_GR_SAVE_SCORE_REQUEST, _data.toByteArray(), _data.toByteArray().getLength());
// 	}
// //	//发送取款(游戏)
// 	sendGameTake(score: number, password: string) {
//         // var _data: CMD_GR_C_TakeScoreReqiest = new CMD_GR_C_TakeScoreReqiest();
//         // _data.lSaveScore = score;
//         // _data.szPassword = new md5().hex_md5(password);
//         // BaseFrame.getInstance().SendData(CMD_Define.MDM_GR_INSURE, CMD_Define.SUB_GR_TAKE_SCORE_REQUEST, _data.toByteArray(), _data.toByteArray().getLength());
// 	}
// //	//发送转账
// 	sendScoreTransfer(userID: number, score: number, password: string, des: string) {
//         // var _data: CMD_GP_UserTransferScore = new CMD_GP_UserTransferScore();
//         // _data.dwGameID = userID;
//         // _data.lTransferScore = score;
//         // _data.szPassword = new md5().hex_md5(password);
//         // _data.szTransRemark = des;
//         // BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_INSURE_TRANSFER_SCORE, _data.toByteArray(), _data.toByteArray().getLength());
// 	}
// //	//发送修改密码
// 	sendEditPassWord(oldPass: string, newPass: string) {
//         // var _data: CMD_GP_ModifyInsurePass = new CMD_GP_ModifyInsurePass();
//         // _data.szDesPassword = oldPass;
//         // _data.szScrPassword = newPass;
//         // BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_INSURE_MODIFY_PASS, _data.toByteArray(), _data.toByteArray().getLength());
// 	}
// //	//发送验证密码
// 	sendCheckPassWord(Pass: string) {
//         // var _data: CMD_GP_CheckInsurePass = new CMD_GP_CheckInsurePass();
//         // _data.szDesPassword = new md5().hex_md5(Pass);

//         // BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_INSURE_CHECK_PASS, _data.toByteArray(), _data.toByteArray().getLength());
// 	}
// //	//消息处理
// 	onMessageEvent(event) {
//         // if (CMD_Define.MDM_LOGIC_SERVER == event.MainCmdID) {
// //			//银行信息
// //			// cc.log("kengdieeadsddvfa");
//         // if (CMD_Define.SUB_INSURE_INFO == event.SubCmdID) {
// //				//获取银行信息
//         // var pDataBuf: CMD_GP_UserInsureInfo = new CMD_GP_UserInsureInfo();
//         // this.m_bankInfo = pDataBuf.read(event.Data);
// //				// GlobalUserItem.lUserCashOut =this.m_bankInfo.lUserInsure   ;
// //				// GlobalUserItem.lUserUnCashout = ExternalFun.getRealNumber(this.m_bankInfo.lUserScore) ;
// //				// GlobalUserItem.lAllUserScore =  ExternalFun.getRealNumber(this.m_bankInfo.lAllUserScore);
// //				// GlobalUserItem.lUserScore = ExternalFun.getRealNumber(GlobalUserItem.lAllUserScore);
// //				// GlobalUserItem.lUserScore = parseFloat(GameTool.getGoldText2(GlobalUserItem.lUserScore));
// //				// cc.log("SUB_INSURE_INFO");
// //				// cc.log("GlobalUserItem.lUserCashOut",GlobalUserItem.lUserCashOut);
// //				// ExternalFun.getEventCenter().emit("MSG_UPDATE_ACCOUNT");
//         // ExternalFun.getEventCenter().emit("MSG_UPDATE_HALLINFO");

// //				// //显示银行
// //				// if (this._viewFrame && this._viewFrame.showBank) {
// //				// 	this._viewFrame.showBank();
// //				// }
//         // }
//         // else if (CMD_Define.SUB_INSURE_ENABLE_RESULT == event.SubCmdID) {
//         // var pResultBuf: CMD_GP_UserInsureEnableResult = new CMD_GP_UserInsureEnableResult()
//         // var info = pResultBuf.read(event.Data);
//         // cc.log(info);

// //				//显示银行
//         // if (0 == info.cbInsureEnabled) //成功
//         // {
//         // this.m_bankInfo.cbBankEnable = 1;
//         // if (this._viewFrame && this._viewFrame.openBankSuccess) {
//         // this._viewFrame.openBankSuccess();
//         // }
//         // }
//         // else {
//         // cc.log(info.szDescribeString);
// //					//ExternalFun.getToastLayer().showToast(2, info.szDescribeString);
//         // }
//         // }
//         // else if (CMD_Define.SUB_INSURE_SUCCESS == event.SubCmdID) {
//         // var pBankOpResult: CMD_GP_IndividuaResult = new CMD_GP_IndividuaResult()
//         // var opResult = pBankOpResult.read(event.Data);
//         // cc.log(opResult);

//         // ExternalFun.getTipLayer().showTip("Successful operation！",null,1);

// //				//刷新银行和身上金币
//         // if (this._viewFrame && this._viewFrame.updateBank) {
// //					//通知大厅更新
//         // GlobalUserItem.lUserScore = opResult.lUserScore;
//         // GlobalUserItem.lUserScore = parseFloat(GameTool.getGoldText2(GlobalUserItem.lUserScore));
//         // GlobalUserItem.lUserInsure = opResult.lUserInsure;
//         // ExternalFun.getEventCenter().emit("MSG_UPDATE_WEATH");

// //					//更新银行界面显示
//         // this._viewFrame.updateBank();

//         // }
//         // }
//         // else if (CMD_Define.SUB_INSURE_FAILURE == event.SubCmdID) {
//         // var pBankFail: CMD_GP_UserInsureFailure = new CMD_GP_UserInsureFailure()
//         // var opFail = pBankFail.read(event.Data);
//         // cc.log(opFail.szDescribeString);
// //				//ExternalFun.getToastLayer().showToast(2, opFail.szDescribeString);

// //				//更新银行界面显示
//         // this._viewFrame.updateBank();
//         // }
//         // else if (CMD_Define.SUB_INSURE_OPEARATE_RESULT == event.SubCmdID) {
//         // var pModifyResult: CMD_GP_OperateResult = new CMD_GP_OperateResult()
//         // var result = pModifyResult.read(event.Data);
//         // cc.log(result);

//         // if (result.wSubCmdID == CMD_Define.SUB_INSURE_CHECK_PASS) {
// //					//进入银行界面
//         // if (0 == result.cbCode && this._viewFrame && this._viewFrame.openBankSuccess) {
//         // this._viewFrame.openBankSuccess();
//         // }
//         // else {
// //						//ExternalFun.getToastLayer().showToast(2, result.szDescribeString);
//         // }
//         // return;
//         // }

//         // if (0 == result.cbCode) //成功
//         // {
// //					//密码修改成功回调
//         // if (this._viewFrame && this._viewFrame.modifyBankPassResult) {
//         // this._viewFrame.modifyBankPassResult();
//         // }
//         // }

//         // }
// //			// else if(CMD_Define.SUB_INSURE_FIRSTPAY == event.SubCmdID){
// //			// 	cc.log("SUB_INSURE_FIRSTPLAY1");
// //			// 	var sc_First_Info: CMD_FIRSTPAY_SC = new CMD_FIRSTPAY_SC();
// //			// 	var firtInfo:CMD_FIRSTPAY_SC = sc_First_Info.read(event.Data);
// //			// 	cc.log("SUB_INSURE_FIRSTPLAY",JSON.stringify(firtInfo));
// //			// 	LogonInfo.firstRecharge = firtInfo.cbFirstPay;
// //			// 	LogonInfo.cbBindMobile = firtInfo.cbBindMobile;
// //			// 	ExternalFun.getEventCenter().emit("MSG_NOTICE_FIRSTRECHARGE",firtInfo);
// //			// }
//         // }
//         // else if (CMD_Define.MDM_GR_INSURE == event.MainCmdID) {
//         // if (CMD_Define.SUB_GR_USER_INSURE_FAILURE == event.SubCmdID) {
//         // var pBankFail: CMD_GP_UserInsureFailure = new CMD_GP_UserInsureFailure()
//         // var opFail = pBankFail.read(event.Data);
//         // cc.log(opFail.szDescribeString);
// //				//ExternalFun.getToastLayer().showToast(2, opFail.szDescribeString);

//         // }
//         // else if(CMD_Define.SUB_GR_USER_INSURE_SUCCESS == event.SubCmdID)
//         // {
//         // var pBankOpResult: CMD_GR_S_UserInsureSucces = new CMD_GR_S_UserInsureSucces()
//         // var opResult = pBankOpResult.read(event.Data);
//         // cc.log(opResult);

// //				//ExternalFun.getToastLayer().showToast(2, "操作成功！");

// //				//刷新银行和身上金币
//         // if (this._viewFrame && this._viewFrame.updateBank) {
// //					//通知大厅更新
//         // GlobalUserItem.lUserScore = opResult.lUserScore;
//         // GlobalUserItem.lUserScore = parseFloat(GameTool.getGoldText2(GlobalUserItem.lUserScore));
//         // GlobalUserItem.lUserInsure = opResult.lUserInsure;
//         // ExternalFun.getEventCenter().emit("MSG_UPDATE_WEATH");

// //					//更新银行界面显示
//         // this._viewFrame.updateBank();
//         // }
//         // }
//         // }
// 	}
// }


// /**
//  * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
//  */
// // import { BaseFrame } from "../BaseFrame";
// // import { ExternalFun } from "../External/ExternalFun";
// // import { md5 } from "../External/md5";
// // import GameTool from "../Game/GameTool";
// // import { CMD_GP_UserInsureInfo, CMD_GP_UserEnableInsure, CMD_GP_UserSaTScore, CMD_GR_C_SaveScoreReqiest, CMD_GR_C_TakeScoreReqiest, CMD_GP_UserTransferScore, CMD_GP_ModifyInsurePass, CMD_GP_CheckInsurePass, CMD_GP_UserInsureEnableResult, CMD_GP_IndividuaResult, CMD_GP_UserInsureFailure, CMD_GP_OperateResult, CMD_FIRSTPAY_SC, CMD_GR_S_UserInsureSucces } from "../Head/CMD_Bank";
// // import { CMD_Define } from "../Head/CMD_Define";
// // import { GlobalUserItem, LogonInfo } from "./GlobalUserItem";
// // 
// // 
// // export class BankFrame {
// // 	public _viewFrame = null;
// // 	public m_bankInfo: CMD_GP_UserInsureInfo = null;
// // 
// // 	public m_bankPass: string = "";
// // 
// // 	//实现单例
// // 	//注意，MultiPlatform是要替换成你自己实现的子类 这里没有实际的作用
// // 	private static instance: BankFrame = null;
// // 	/**
// // 	 * 获取实例的静态方法实例
// // 	 * @return
// // 	 *
// // 	 */
// // 	public static getInstance(): BankFrame {
// // 		if (null == this.instance) {
// // 			this.instance = new BankFrame();
// // 			this.instance.onInitData()
// // 		}
// // 		return this.instance;
// // 	}
// // 
// // 	public constructor() {
// // 	}
// // 
// // 	public setViewFrame(viewFrame: any) {
// // 		this._viewFrame = viewFrame
// // 	}
// // 
// // 	public getViewFrame(): any {
// // 		return this._viewFrame;
// // 	}
// // 
// // 	//初始化数据
// // 	onInitData() {
// // 		this._viewFrame = null;
// // 		this.m_bankInfo = null;
// // 
// // 		//房间信息
// // 		// 暂时屏蔽
// // 		// ExternalFun.getEventCenter().on("GameMsg", this.onMessageEvent, this);
// // 	}
// // 
// // 	//发送消息
// // 	//查询银行信息
// // 	sendGetBankInfo() {
// // 		cc.log("查询银行信息");
// // 
// // 		BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_QUERY_INSURE_INFO);
// // 	}
// // 
// // 	//发送开通银行
// // 	sendOpenBank(password: string) {
// // 		var _data: CMD_GP_UserEnableInsure = new CMD_GP_UserEnableInsure();
// // 		_data.szInsurePass = new md5().hex_md5(password);
// // 		BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_INSURE_ENABLE, _data.toByteArray(), _data.toByteArray().getLength());
// // 	}
// // 
// // 	//发送存取款(大厅)
// // 	sendSaveOrTake(type: number, score: number, password: string) {
// // 		var _data: CMD_GP_UserSaTScore = new CMD_GP_UserSaTScore();
// // 		_data.bSvaeOrTake = type;
// // 		_data.lOpScore = score;
// // 		_data.szPassword = new md5().hex_md5(password);
// // 		BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_INSURE_SAT_SCORE, _data.toByteArray(), _data.toByteArray().getLength());
// // 	}
// // 
// // 	//发送存款(游戏)
// // 	sendGameSave(score: number) {
// // 		var _data: CMD_GR_C_SaveScoreReqiest = new CMD_GR_C_SaveScoreReqiest();
// // 		_data.lSaveScore = score;
// // 		BaseFrame.getInstance().SendData(CMD_Define.MDM_GR_INSURE, CMD_Define.SUB_GR_SAVE_SCORE_REQUEST, _data.toByteArray(), _data.toByteArray().getLength());
// // 	}
// // 
// // 	//发送取款(游戏)
// // 	sendGameTake(score: number, password: string) {
// // 		var _data: CMD_GR_C_TakeScoreReqiest = new CMD_GR_C_TakeScoreReqiest();
// // 		_data.lSaveScore = score;
// // 		_data.szPassword = new md5().hex_md5(password);
// // 		BaseFrame.getInstance().SendData(CMD_Define.MDM_GR_INSURE, CMD_Define.SUB_GR_TAKE_SCORE_REQUEST, _data.toByteArray(), _data.toByteArray().getLength());
// // 	}
// // 
// // 	//发送转账
// // 	sendScoreTransfer(userID: number, score: number, password: string, des: string) {
// // 		var _data: CMD_GP_UserTransferScore = new CMD_GP_UserTransferScore();
// // 		_data.dwGameID = userID;
// // 		_data.lTransferScore = score;
// // 		_data.szPassword = new md5().hex_md5(password);
// // 		_data.szTransRemark = des;
// // 		BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_INSURE_TRANSFER_SCORE, _data.toByteArray(), _data.toByteArray().getLength());
// // 	}
// // 
// // 	//发送修改密码
// // 	sendEditPassWord(oldPass: string, newPass: string) {
// // 		var _data: CMD_GP_ModifyInsurePass = new CMD_GP_ModifyInsurePass();
// // 		_data.szDesPassword = oldPass;
// // 		_data.szScrPassword = newPass;
// // 		BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_INSURE_MODIFY_PASS, _data.toByteArray(), _data.toByteArray().getLength());
// // 	}
// // 
// // 	//发送验证密码
// // 	sendCheckPassWord(Pass: string) {
// // 		var _data: CMD_GP_CheckInsurePass = new CMD_GP_CheckInsurePass();
// // 		_data.szDesPassword = new md5().hex_md5(Pass);
// // 
// // 		BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_INSURE_CHECK_PASS, _data.toByteArray(), _data.toByteArray().getLength());
// // 	}
// // 
// // 	//消息处理
// // 	onMessageEvent(event) {
// // 		if (CMD_Define.MDM_LOGIC_SERVER == event.MainCmdID) {
// // 			//银行信息
// // 			// cc.log("kengdieeadsddvfa");
// // 			if (CMD_Define.SUB_INSURE_INFO == event.SubCmdID) {
// // 				//获取银行信息
// // 				var pDataBuf: CMD_GP_UserInsureInfo = new CMD_GP_UserInsureInfo();
// // 				this.m_bankInfo = pDataBuf.read(event.Data);
// // 				// GlobalUserItem.lUserCashOut =this.m_bankInfo.lUserInsure   ;
// // 				// GlobalUserItem.lUserUnCashout = ExternalFun.getRealNumber(this.m_bankInfo.lUserScore) ;
// // 				// GlobalUserItem.lAllUserScore =  ExternalFun.getRealNumber(this.m_bankInfo.lAllUserScore);
// // 				// GlobalUserItem.lUserScore = ExternalFun.getRealNumber(GlobalUserItem.lAllUserScore);
// // 				// GlobalUserItem.lUserScore = parseFloat(GameTool.getGoldText2(GlobalUserItem.lUserScore));
// // 				// cc.log("SUB_INSURE_INFO");
// // 				// cc.log("GlobalUserItem.lUserCashOut",GlobalUserItem.lUserCashOut);
// // 				// ExternalFun.getEventCenter().emit("MSG_UPDATE_ACCOUNT");
// // 				ExternalFun.getEventCenter().emit("MSG_UPDATE_HALLINFO");
// // 				
// // 				// //显示银行
// // 				// if (this._viewFrame && this._viewFrame.showBank) {
// // 				// 	this._viewFrame.showBank();
// // 				// }
// // 			}
// // 			else if (CMD_Define.SUB_INSURE_ENABLE_RESULT == event.SubCmdID) {
// // 				var pResultBuf: CMD_GP_UserInsureEnableResult = new CMD_GP_UserInsureEnableResult()
// // 				var info = pResultBuf.read(event.Data);
// // 				cc.log(info);
// // 
// // 				//显示银行
// // 				if (0 == info.cbInsureEnabled) //成功
// // 				{
// // 					this.m_bankInfo.cbBankEnable = 1;
// // 					if (this._viewFrame && this._viewFrame.openBankSuccess) {
// // 						this._viewFrame.openBankSuccess();
// // 					}
// // 				}
// // 				else {
// // 					cc.log(info.szDescribeString);
// // 					//ExternalFun.getToastLayer().showToast(2, info.szDescribeString);
// // 				}
// // 			}
// // 			else if (CMD_Define.SUB_INSURE_SUCCESS == event.SubCmdID) {
// // 				var pBankOpResult: CMD_GP_IndividuaResult = new CMD_GP_IndividuaResult()
// // 				var opResult = pBankOpResult.read(event.Data);
// // 				cc.log(opResult);
// // 
// // 				ExternalFun.getTipLayer().showTip("Successful operation！",null,1);
// // 
// // 				//刷新银行和身上金币
// // 				if (this._viewFrame && this._viewFrame.updateBank) {
// // 					//通知大厅更新
// // 					GlobalUserItem.lUserScore = opResult.lUserScore;
// // 					GlobalUserItem.lUserScore = parseFloat(GameTool.getGoldText2(GlobalUserItem.lUserScore));
// // 					GlobalUserItem.lUserInsure = opResult.lUserInsure;
// // 					ExternalFun.getEventCenter().emit("MSG_UPDATE_WEATH");
// // 
// // 					//更新银行界面显示
// // 					this._viewFrame.updateBank();
// // 
// // 				}
// // 			}
// // 			else if (CMD_Define.SUB_INSURE_FAILURE == event.SubCmdID) {
// // 				var pBankFail: CMD_GP_UserInsureFailure = new CMD_GP_UserInsureFailure()
// // 				var opFail = pBankFail.read(event.Data);
// // 				cc.log(opFail.szDescribeString);
// // 				//ExternalFun.getToastLayer().showToast(2, opFail.szDescribeString);
// // 
// // 				//更新银行界面显示
// // 				this._viewFrame.updateBank();
// // 			}
// // 			else if (CMD_Define.SUB_INSURE_OPEARATE_RESULT == event.SubCmdID) {
// // 				var pModifyResult: CMD_GP_OperateResult = new CMD_GP_OperateResult()
// // 				var result = pModifyResult.read(event.Data);
// // 				cc.log(result);
// // 
// // 				if (result.wSubCmdID == CMD_Define.SUB_INSURE_CHECK_PASS) {
// // 					//进入银行界面
// // 					if (0 == result.cbCode && this._viewFrame && this._viewFrame.openBankSuccess) {
// // 						this._viewFrame.openBankSuccess();
// // 					}
// // 					else {
// // 						//ExternalFun.getToastLayer().showToast(2, result.szDescribeString);
// // 					}
// // 					return;
// // 				}
// // 
// // 				if (0 == result.cbCode) //成功
// // 				{
// // 					//密码修改成功回调
// // 					if (this._viewFrame && this._viewFrame.modifyBankPassResult) {
// // 						this._viewFrame.modifyBankPassResult();
// // 					}
// // 				}
// // 
// // 			}
// // 			// else if(CMD_Define.SUB_INSURE_FIRSTPAY == event.SubCmdID){
// // 			// 	cc.log("SUB_INSURE_FIRSTPLAY1");
// // 			// 	var sc_First_Info: CMD_FIRSTPAY_SC = new CMD_FIRSTPAY_SC();
// // 			// 	var firtInfo:CMD_FIRSTPAY_SC = sc_First_Info.read(event.Data);
// // 			// 	cc.log("SUB_INSURE_FIRSTPLAY",JSON.stringify(firtInfo));
// // 			// 	LogonInfo.firstRecharge = firtInfo.cbFirstPay;
// // 			// 	LogonInfo.cbBindMobile = firtInfo.cbBindMobile;
// // 			// 	ExternalFun.getEventCenter().emit("MSG_NOTICE_FIRSTRECHARGE",firtInfo);
// // 			// }
// // 		}
// // 		else if (CMD_Define.MDM_GR_INSURE == event.MainCmdID) {
// // 			if (CMD_Define.SUB_GR_USER_INSURE_FAILURE == event.SubCmdID) {
// // 				var pBankFail: CMD_GP_UserInsureFailure = new CMD_GP_UserInsureFailure()
// // 				var opFail = pBankFail.read(event.Data);
// // 				cc.log(opFail.szDescribeString);
// // 				//ExternalFun.getToastLayer().showToast(2, opFail.szDescribeString);
// // 
// // 			}
// // 			else if(CMD_Define.SUB_GR_USER_INSURE_SUCCESS == event.SubCmdID)
// // 			{
// // 				var pBankOpResult: CMD_GR_S_UserInsureSucces = new CMD_GR_S_UserInsureSucces()
// // 				var opResult = pBankOpResult.read(event.Data);
// // 				cc.log(opResult);
// // 
// // 				//ExternalFun.getToastLayer().showToast(2, "操作成功！");
// // 
// // 				//刷新银行和身上金币
// // 				if (this._viewFrame && this._viewFrame.updateBank) {
// // 					//通知大厅更新
// // 					GlobalUserItem.lUserScore = opResult.lUserScore;
// // 					GlobalUserItem.lUserScore = parseFloat(GameTool.getGoldText2(GlobalUserItem.lUserScore));
// // 					GlobalUserItem.lUserInsure = opResult.lUserInsure;
// // 					ExternalFun.getEventCenter().emit("MSG_UPDATE_WEATH");
// // 
// // 					//更新银行界面显示
// // 					this._viewFrame.updateBank();
// // 				}
// // 			}
// // 		}
// // 	}
// // 
// // }
