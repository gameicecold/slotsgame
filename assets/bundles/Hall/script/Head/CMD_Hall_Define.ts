import { _decorator } from 'cc';
export class CMD_Hall_Define{
    //logic---------------------------------------------------------------------
    public static MDM_LOGIC_SERVER                               = 11;
    
    //agent 发送
    public static SUB_AGENT_QMD_BIND = 300;//绑定代理
    public static SUB_AGENT_QMD_INFO = 301;//分享页面获取四项汇总信息主界面 包括上级代理ID
    public static SUB_AGENT_QMD_CHILD = 302;//直系下线详情
    public static SUB_AGENT_QMD_WEEKCOMSHISTROY = 303;//每周历史返佣信息
    public static SUB_AGENT_QMD_RANKLIST = 304;//榜单（本周获得佣金的排行榜）
    public static SUB_AGENT_QMD_GETCOMS = 305;//领取佣金接口
    public static SUB_AGENT_QMD_GETCOMS_ORDERLIST = 306;//领取佣金订单接口
    public static SUB_AGENT_QMD_SERIEL_CONFIG = 307;//流水业绩配
    //agent 回调
    public static DBO_AGENT_QMD_BIND = 310;//绑定返回
    public static DBO_AGENT_QMD_INFO = 311;//分享页面获取四项汇总信息主界面 包括上级代理ID
    public static SUB_RET_AGENT_QMD_CHILD = 312;//Team结果
    public static SUB_RET_AGENT_QMD_WEEKCOMSHISTROY = 313;//history
    public static SUB_RET_AGENT_QMD_RANKLIST = 314;//榜单（本周获得佣金的排行榜）
    public static SUB_RET_AGENT_QMD_GETCOMS=315;//领取佣金接口
    public static SUB_RET_AGENT_QMD_GETCOMS_ORDERLIST=316;//领取佣金订单接口返回
    public static SUB_RET_AGENT_QMD_SERIEL_CONFIG = 317;//liushui返回
    public static MDM_LOGIC_LOGON = 10;
    ///////KYC///////
    public static SUB_BIND_THIRDPART = 8;
    public static SUB_KYC_INFO = 17;
    public static SUB_INFO = 18;
    public static MDM_GF_FRAME = 220//框架命令
    public static MDM_GF_FRAME_NEW = 200//框架命令
    public static SUB_GF_USER_JOINGAME = 5;//发送参加
    //回调
    public static MDM_LOGIC_SERVICE = 11;
    public static SUB_GET_USER_PLAZADATA = 24;//个人信息
    public static SUB_USERPLAZADATE_RESULT = 18;//个人信息回调
    public static SUB_GET_USER_VIPCONFIG = 25;//vip
    public static SUB_GET_USERVIPCONFIG_RESULT = 19;//vip回调
   // public static SUB_GET_DAYSIGNIN = 33;//round领取
   // public static SUB_GET_USER_VIPREWORD = 26;//vp领取
   // public static SUB_GET_USER_REWORD_RESULT = 20;//领取回调
    public static SUB_GET_CASHBACK = 31;//领取cashBack
    public static SUB_GET_CASHBACK_RESULT = 43;
    public static SUB_GET_SHAREPAGEINFO = 29;//分享
    public static SUB_SHARE_PAGEINFO_REULST = 22;//分享回调
    public static SUB_SHAREDAYCOLLECT = 42;//分享日统计
    public static SUB_GET_SHAREDAYCOLLECT_RESULT = 26;//分享日统计huidiao
    public static SUB_SHAREPERSONCOLLECT = 43;//分享下线成员
    public static SUB_GET_SHAREPERSONCOLLECT_RESULT = 27;//分享下线列表huidiao
    public static SUB_PDDPAGEINFO = 44;//页面初始化
    public static SUB_GET_PDDRAGEINFO_RESULT = 28;//PDD页面初始化
    public static SUB_PDDPAGECHILDLIST = 45;//PDD下线列表
    public static SUB_GET_PDDCHILDLIST = 29;//
    public static SUB_ShareWithDraw = 41;//分享withdraw
    public static SUB_SHARE_WITHDRAW_RESULT = 30;
    public static SUB_PDDSHAREWITHDRAW = 46;//pdd withdraw
    public static SUB_PDDSHARE_WITHDRAW_RESULT = 31;
   // public static SUB_GETSHARA_REWORD = 30//分享邀请领取
   // public static SUB_GET_SHARE_REWORD_RESULT = 42;//vip每日领取奖励结果
    public static SUB_GET_ROUNDGAME_CONFIG = 35;//转盘配置
    public static SUB_GET_ROUNDGAMECONFIG_RESULT = 24;//转盘配置回调
    public static SUB_USER_USEROUND = 32;//转盘领取
    public static SUB_GET_USEROUNDGAME_RESULT = 44;
    public static SUB_GET_TURNTABLEINFO = 47;//新转盘
    public static SUB_GET_TURNTABLEINFO_RESULT = 51;
    public static SUB_USER_PLAYTURNTABLE = 48;
    public static SUB_GET_PLAYTURNTABLE_RESULT = 52;
    public static SUB_GET_RECHARGE_CONFIG = 34;
    public static SUB_GET_RECHARGECONFIG_RESULT = 23;//商店
    
    public static SUB_CHECKIN_QUERY = 36;//签到状态
    public static SUB_CHECKIN_INFO = 46;//签到状态结果
    public static SUB_CHECKIN_DONE = 37;//签到
    public static SUB_CHECKIN_RESULT = 47;//签到结果
    public static SUB_GET_DAYCARDINFOSUB_GET_DAYCARDINFO = 27;//购买的周卡信息
    public static SUB_USER_DAYCARD_STATUS_REULST = 21;
   // public static SUB_GET_DAYCARDREWORD = 28;//day领取
   // public static SUB_GET_DAYDCARD_REWORD_RESULT = 41;//day领取
   // public static SUB_GET_USERTRANSFER_INFO = 38;//转账信息
   // public static SUB_GET_TRANSFERINFORESULT = 48;//结果
    public static SUB_TRANSFER = 39;
    public static SUB_TRANSFERRESULT = 49;
   // public static SUB_GET_TRANSFER_ORDERLIST = 40;
   // public static SUB_GET_TRANSFER_ORDERLIST_RESULT = 25;
    public static SUB_GET_CASHOUT_ORDERLIST = 40;//提现记录
    public static SUB_GET_CASHOUT_ORDERLIST_RESULT = 25;
    public static SUB_LOAD_EVERYDAY_REWORD = 33;//发送领取界面和发送领取
    public static SUB_LOAD_REVRYDAY_LOGONREWORD = 40;
    public static SUB_GIVE_REVRYDAY_LOGONREWORD = 50;
}
