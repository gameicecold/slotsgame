import { _decorator, log } from 'cc';
import { BaseFrame } from "../../../../Script/BaseFrame";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import GameTool from "../../../../Script/Game/GameTool";
import { CMD_Define } from "../../../../Script/Head/CMD_Define";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { CMD_GP_CheckInInfo, CMD_GP_CheckInGetCycReward, tagSignInReward, CMD_GP_CheckInResult, CMD_GP_CheckInInfo_30Days, tagSignIn30DaysReward } from "../Head/CMD_DailyBonus";


export class DailyBonusFrame 
{
	public _viewFrame = null;
	public m_pDailyInfo:CMD_GP_CheckInInfo = null;
	public m_SignList = [];					//签到道具礼包
	public m_RewardsList = [];				//签到奖励礼包

	//实现单例
	//注意，MultiPlatform是要替换成你自己实现的子类 这里没有实际的作用
	private static  instance: DailyBonusFrame = null;
    /**
     * 获取实例的静态方法实例
     * @return
     *
     */
	public static getInstance(): DailyBonusFrame {
		if (null == this.instance) {
			this.instance = new DailyBonusFrame();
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
		this.m_pDailyInfo = null;

		//房间信息
		// ExternalFun.getEventCenter().on("GameMsg", this.onMessageEvent, this);
	}

	//发送消息
	//查询签到信息
	sendGetDailyInfo() {
		log("查询签到信息");

		BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_CHECKIN_QUERY);
	}
	sendGetDailyInfo_30days(){
		BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_CHECKIN_30DAYS_QUERY);
	}

	//发送执行签到
	sendSign()
	{
		BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_CHECKIN_DONE);
	}
	sendSign_30days()
	{
		BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_CHECKIN_DONE_30DAYS);
	}

	//发送领取礼包
	sendGetRewards(nPackageID:number)
	{
		var _data: CMD_GP_CheckInGetCycReward = new CMD_GP_CheckInGetCycReward();
		_data.nPackageID = nPackageID;
		BaseFrame.getInstance().SendData(CMD_Define.MDM_LOGIC_SERVER, CMD_Define.SUB_CHECKIN_GETCYCREWARD, _data.toByteArray(), _data.toByteArray().getLength());
	}

	//消息处理
	onMessageEvent(event) {
		if (CMD_Define.MDM_LOGIC_SERVER == event.MainCmdID) 
		{
			//银行信息
			if (CMD_Define.SUB_CHECKIN_INFO == event.SubCmdID) 
			{
				//获取签到信息
				var pDataBuf: CMD_GP_CheckInInfo = new CMD_GP_CheckInInfo();
				this.m_pDailyInfo = pDataBuf.read(event.Data);
				log("SUB_CHECKIN_INFO",this.m_pDailyInfo);
				this.m_SignList = [];
				this.m_RewardsList = [];

				var num = this.m_pDailyInfo.nPackCount;
				for(var i = 0; i < num; i++)
				{
					var pBuf: tagSignInReward = new tagSignInReward();
					var info = pBuf.read(event.Data);
					if(0 == info.cbType)
					{
						this.m_SignList.push(info);
					}
					else if(1 == info.cbType)
					{
						this.m_RewardsList.push(info);
					}
				}

				//排序
				var compare = function (a, b):number
				{
					if(a.nSortID > b.nSortID)
					{
					return 1;
					}
					else if(a.nSortID < b.nSortID)
					{
					return -1;
					}
					return 0;
				};
				this.m_SignList.sort(compare);
				this.m_RewardsList.sort(compare);
				log("m_RewardsList:",this.m_RewardsList);
				log("m_SignList:",this.m_SignList);
				//显示

				if(this._viewFrame && this._viewFrame.initSignLayer)
				{
					// this._viewFrame.initSignLayer();
				}
				ExternalFun.getEventCenter().emit("MSG_DAILY_INFO",this.m_pDailyInfo);
			}
			else if(CMD_Define.SUB_CHECKIN_RESULT == event.SubCmdID)
			{
				var pResultBuf:CMD_GP_CheckInResult = new CMD_GP_CheckInResult()
				var resultinfo = pResultBuf.read(event.Data);
				log("SUB_CHECKIN_RESULT",resultinfo);

				//如果失败
				if(! resultinfo.bSuccessed)
				{
					ExternalFun.getEventCenter().emit("MSG_UPDATE_WEATH",resultinfo);
					return;
				}

				//根据类型作出处理
				if(0 == resultinfo.cbType)
				{
					//更新信息,签到次数加1
					this.m_pDailyInfo.wSeriesDate += 1;
					this.m_pDailyInfo.bTodayChecked = true;
					if(this._viewFrame && this._viewFrame.updateSign)
					{
						this._viewFrame.updateSign(resultinfo.nPackageID, resultinfo.szPackInfo);
					}
				}
				else if(1 == resultinfo.cbType)  //领取累计签到
				{
					//更新信息
					var num = this.m_RewardsList.length;
					for(var i = 0; i < num; i ++)
					{
						if(this.m_RewardsList[i].nPackageID == resultinfo.nPackageID)
						{
							this.m_pDailyInfo.nGotPackageID[i] = this.m_RewardsList[i].nNeedDay;
						}
					}
					if(this._viewFrame && this._viewFrame.updateRewards)
					{
						this._viewFrame.updateRewards();
					}
				}

				//通知大厅更新
				GlobalUserItem.lUserScore = resultinfo.lScore+resultinfo.lInsureScore;
				GlobalUserItem.lUserScore = parseFloat(GameTool.getGoldText2(GlobalUserItem.lUserScore));
				//GlobalUserItem.lUserInsure = resultinfo.lInsureScore;
				//GlobalUserItem.lDiamond = resultinfo.lDiamond;
				//GlobalUserItem.nAwardsTickets = resultinfo.nAwardsTickets;
				ExternalFun.getEventCenter().emit("MSG_UPDATE_WEATH",resultinfo);
			}
			else if(CMD_Define.SUB_CHECKIN_30DAYS_INFO == event.SubCmdID){
				var chinfo: CMD_GP_CheckInInfo_30Days = new CMD_GP_CheckInInfo_30Days();
				this.m_pDailyInfo_30days = chinfo.read(event.Data);
				log("SUB_CHECKIN_INFO_30DAYS",this.m_pDailyInfo_30days);
				this.m_SignList_30days = [];

				var num = this.m_pDailyInfo_30days.nPackCount;
				for(var i = 0; i < num; i++)
				{
					var rewardInfo: tagSignIn30DaysReward = new tagSignIn30DaysReward();
					var info_30days = rewardInfo.read(event.Data);
					// if(0 == info.cbType)
					// {
					// 	this.m_SignList.push(info);
					// }
					// else if(1 == info.cbType)
					// {
					// 	this.m_RewardsList.push(info);
					// }
					this.m_SignList_30days.push(info_30days);
				}
				ExternalFun.getEventCenter().emit("MSG_DAILY_INFO_30DAYS",this.m_pDailyInfo_30days);
			}
			else if(CMD_Define.SUB_CHECKIN_30DAYS_RESULT == event.SubCmdID)
			{
				let pResultBuf:CMD_GP_CheckInResult = new CMD_GP_CheckInResult()
				let resultinfo = pResultBuf.read(event.Data);
				log("SUB_CHECKIN_RESULT",resultinfo);

				//如果失败
				if(! resultinfo.bSuccessed)
				{
					ExternalFun.getEventCenter().emit("MSG_UPDATE_WEATH",resultinfo);
					return;
				}

				//根据类型作出处理
				if(0 == resultinfo.cbType)
				{
					//更新信息,签到次数加1
					// this.m_pDailyInfo_30days.wSeriesDate += 1;
					this.m_pDailyInfo_30days.bTodayChecked = true;
					if(this._viewFrame && this._viewFrame.updateSign)
					{
						this._viewFrame.updateSign(resultinfo.nPackageID, resultinfo.szPackInfo);
					}
				}
				else if(1 == resultinfo.cbType)  //领取累计签到
				{
					//更新信息
					var num = this.m_SignList_30days.length;
					for(var i = 0; i < num; i ++)
					{
						// if(this.m_SignList_30days[i].nPackageID == resultinfo.nPackageID)
						// {
						// 	this.m_pDailyInfo_30days.nGotPackageID[i] = this.m_SignList_30days[i].nNeedDay;
						// }
					}
					if(this._viewFrame && this._viewFrame.updateRewards)
					{
						this._viewFrame.updateRewards();
					}
				}

				//通知大厅更新
				GlobalUserItem.lUserScore = resultinfo.lScore+resultinfo.lInsureScore;
				//GlobalUserItem.lUserInsure = resultinfo.lInsureScore;
				//GlobalUserItem.lDiamond = resultinfo.lDiamond;
				//GlobalUserItem.nAwardsTickets = resultinfo.nAwardsTickets;
				ExternalFun.getEventCenter().emit("MSG_UPDATE_WEATH",resultinfo);
			}
		}
	}
	public m_SignList_30days = [];
	public m_pDailyInfo_30days:CMD_GP_CheckInInfo_30Days = null;

}
