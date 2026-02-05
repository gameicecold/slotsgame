
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { MyByteArray } from "../MyByteArray";

//银行资料
export class CMD_Define
{
   public static MDM_CS_HARET = 4000;
   //群发消息------------------------------------------------------------------
   public static MDM_CS_MESSAGE_BATCH                           = 5;

   public static SUB_CS_S_MESSAGE_TRUMPET                       = 1;  // 喇叭消息
   public static SUB_CS_S_MAIL_MESSAGE                          = 2;  // 推送邮件
   public static SUB_CS_S_GAME_SCENE:number                     = 11; // 游戏场景
   public static SUB_CS_S_GAME_RECORD:number                    = 12; // 游戏记录


   //错误消息------------------------------------------------------------------
   public static MDM_CS_ERROR                                   = 9;

   public static SUB_CS_C_SEND_ERROR_INFO                       = 1;//错误消息


   //登录消息------------------------------------------------------------------
   public static MDM_MB_LOGON                                   = 10;

   public static SUB_MB_REGISTER_ACCOUNT                        = 1; //账号注册
   public static SUB_MB_LOGON_ACCOUNTS                          = 2; //账号登录
   public static SUB_LOGON_TOKEN                                = 10; //token登录
   public static SUB_LOGON_TOKEN_WITHCHANNEL                    = 11; //token登录新 渠道
   public static SUB_MB_LOGON_OTHERPLATFORM                     = 3; //其他登录
   public static SUB_MB_LOGON_VISITOR                           = 4; //游客登录
   public static SUB_MB_LOGON_PHONE                             = 5; //手机登录
   public static SUB_MB_CHANGE_MACHINE                          = 6; //更换设备
   public static SUB_MODIFY_PASSWORD                            = 7; //修改密码
   public static SUB_UPDATE_ACCOUNT_WX                          = 8; //升级微信
   public static SUB_UPDATE_ACCOUNT_PH	                         = 9; //升级手机
   public static SUB_LOGON_ALLINONE = 16;
   public static SUB_LOGON_ALLINONENEW = 17;
   public static SUB_MB_LOGON_SUCCESS                           = 10;//登录成功
   public static SUB_MB_LOGON_FAILURE                           = 11;//登录失败
   public static SUB_UPDATE_SUCCESS                             = 12;//升级成功
   public static SUB_UPDATE_FAILURE                             = 13;//升级失败

   public static SUB_LOGON_PROTO                             = 16;//proto登录
   public static SUB_MB_LOGON_SUCCESS_PROTO                     = 20;//proto登录成功

   // public static SUB_LOGON_FAILURE = 11;
         

   //logic---------------------------------------------------------------------
   public static MDM_LOGIC_SERVER                               = 11;

   public static SUB_REAL_AUTH                                  = 1; //实名认证
   public static SUB_CHECKIN_QUERY                              = 2; //查询签到
   public static SUB_CHECKIN_DONE                               = 3; //执行签到
   public static SUB_CHECKIN_GETCYCREWARD                       = 4; //领取礼包
   public static SUB_TASK_LOAD_INFO                             = 5;//
   public static SUB_TASK_TAKE_REWARD                           = 6;//
   public static SUB_QUERY_SYS_MESSAGE                          = 23;//系统公告
   public static SUB_CHECKIN_30DAYS_QUERY                       = 10; //查询30天签到
   public static SUB_CHECKIN_DONE_30DAYS                        = 24; //执行30天签到

   public static SUB_USER_MODIFY_USERNICK                       = 7; //修改昵称
   public static SUB_USER_MODIFY_FACE                           = 8; //修改头像
   public static SUB_USER_MODIFY_UNDERWRITE                     = 9; //修改签名
   public static SUB_SYSMESSAGE_RESULT                          = 119;//系统公告返回
   

   //银行服务
   public static SUB_QUERY_INSURE_INFO                          = 11; //查询银行
   public static SUB_INSURE_ENABLE                              = 12; //开通银行
   public static SUB_INSURE_SAT_SCORE                           = 13; //存取金币
   public static SUB_INSURE_TRANSFER_SCORE                      = 14; //转账操作
   public static SUB_INSURE_MODIFY_PASS                         = 15; //修改密码
   public static SUB_INSURE_CHECK_PASS                          = 16; //验证密码
   public static SUB_SPREATER_REWORD                            = 17; //推荐奖励领取

   public static SUB_QUERY_FRIESTPAY                            = 18; //个人信息（包括首冲）
   public static SUB_BIND_MOBILE                                = 22; //发送绑定

   // 邮件服务
   public static SUB_MAIL_LOAD_MESSAGE                          = 20; // 加载邮件
   public static SUB_MAIL_UPDATE_STATUS                         = 21; // 更新邮件

   //分层功能
   public static SUB_GET_SHOWCONFIG = 25; // 分层功能
   public static SUB_SHOW_CONFIG_RESULT = 554; // 分层功能返回

      
   public static SUB_SCORE_RESULT                               = 100; //财富结果
   public static SUB_INSURE_OPEARATE_RESULT                     = 101; //操作结果
   public static SUB_CHECKIN_INFO                               = 102; //签到信息
   public static SUB_CHECKIN_INFO_END                           = 103; //签到信息
   public static SUB_CHECKIN_RESULT                             = 104; //签到结果
   public static SUB_TASK_INFO_RESULT                           = 105; //taskload结果
   public static SUB_TASK_REWARD_RESULT                         = 106  //reward结果
   public static SUB_INSURE_SUCCESS                             = 107; //银行成功
   public static SUB_INSURE_FAILURE                             = 108; //银行失败
   public static SUB_INSURE_INFO                                = 109; //银行信息
   public static SUB_INSURE_ENABLE_RESULT                       = 110; //开通结果
   public static SUB_SEND_SYSTEM_MESSAGE                        = 111; //系统消息 
   public static SUB_SEND_MOVIE_MESSAGE                         = 120; //全局的跑马灯
   public static SUB_USER_RESULT_NICK                           = 112; //修改昵称
   public static SUB_USER_RESULT_FACE                           = 113; //修改头像
   public static SUB_USER_RESULT_UNDERWRITE                     = 114; //修改签名

   public static SUB_MAIL_RESULT_MESSAGE                        = 115; // 邮件结果
   // public static SUB_MAIL_RESULT_STATUS                         = 116; // 更新邮件
   public static SUB_GET_EMAIL_READ_RESULT = 45;//更新邮件
   public static SUB_MAIL_NEW_MESSAGE                           = 117; // 推送邮件
   public static SUB_SPREATERREWORD_RESULT                      = 118; // 推荐领取结果
   public static SUB_INSURE_FIRSTPAY                            = 202; // 首冲回调
   public static DBO_BIND_MOBILE_RESULT                         = 203; // 绑定手机回调
   public static SUB_CHECKIN_30DAYS_INFO                        = 204; // 30天签到配置信息等
   // public static SUB_CHECKIN_INFO_30DAYS_END                    = 205;
   public static SUB_CHECKIN_30DAYS_RESULT                      = 121; // 30天签到回调
//分享信息
   public static SUB_SHARE_GET = 800;  //获取自己的分享数据（并自动产生自己的分享码）

   public static SUB_SHARE_BIND = 801;    //绑定分享码
   public static SUB_SHARE_MYBONUS = 802;    //获取自己的分享奖励
   public static SUB_SHARE_MYMEMBERS = 803;    //获取自己的下线情况
   // public static SUB_SHARE_RANKSELF = 804;    //获取分享榜自己的

   public static SUB_SHARE_RANKSELF = 805;    //获取分享榜自己的
   public static SUB_SHARE_RANK = 806;    //获取分享榜总的
   //道具信息-------------------------------------------------------------------
   public static MDM_LOGIC_PROPERIY_SERVICE                     = 13;

   public static SUB_PROPERTY_QUERY                             = 1;    //道具查询
   public static SUB_PROPERTY_BUY                               = 2;    //道具购买
   public static SUB_PROPERTY_USE                               = 3;    //道具使用
   public static SUB_QUERY_BACKPACKET                           = 4;    //背包查询
   public static SUB_PROPERTY_TRUMPET                           = 5;    //用户喇叭

   public static SUB_PROPERIY_LIST                              = 100;  //道具列表
   public static SUB_PROPERTY_QUERY_RESULT                      = 101;  //道具查询
   public static SUB_PROPERTY_BUY_RESULT                        = 102;  //道具购买
   public static SUB_PROPERIY_USE_RESULT                        = 103;  //道具使用
   public static SUB_QUERY_BACKPACKET_RESULT                    = 104;  //背包查询
   public static SUB_PROPERTY_TRUMPET_RESULT                    = 105;  //用户喇叭
   

   //状态信息------------------------------------------------------------------
   public static MDM_STATUS_SERVICE                             = 102;

   public static SUB_CS_C_USER_ENTER_GAME                       = 1;//进入游戏
   public static SUB_CS_C_GET_USER_INFO                         = 2;//查询用户
   public static SUB_CS_C_GET_ONLINE_COUNT                      = 3;//房间人数
   public static SUB_CS_C_GET_GAME_RECORD:number                = 4; // 获取路单
   public static SUB_CS_C_ENTER_GAME_BY_SERVERID                = 5;//通过serverID进入游戏

   public static SUB_MB_SEND_KIND_ITEM                          = 10;//游戏列表
   public static SUB_MB_SEND_SERVER_ITEM                        = 11;//房间列表

   public static SUB_CS_S_GET_USER_INFO                         = 12;//查询用户

   public static SUB_CS_S_GET_ONLINE_COUNT                      = 13;//房间人数
   public static SUB_CS_S_SEND_INTERPROPERTY                    = 14;//互动道具
   public static SUB_CS_S_SEND_GAME_RECORD:number               = 15; // 获取路单
   public static SUB_CS_S_SEND_USER_SCOREINFO:number            = 16;//

   //状态信息------------------------------------------------------------------
   public static MDM_CS_STATUS_TRANSMIT                             = 103;

   public static SUB_CS_S_GAME_SHUT = 301;
   


   //系统消息-----------------------------------------------------------------
   public static MDM_CM_SYSTEM                                  = 1000;

   public static SUB_CM_SYSTEM_MESSAGE                          = 1;//系统消息


   //---------------------------------------------------------------------------
   //                             超过200为游戏服的消息
   //---------------------------------------------------------------------------

   //登录信息--------------------------------------------------------------------
   public static MDM_GR_LOGON                                   = 201;

   // 登录
   public static MDM_GR_PLAYER_PHONE = 1;
   public static SUB_GR_PLAYER_PHONE = 1;

   public static SUB_GR_LOGON_SUCCESS                           = 100;//登录成功
   public static SUB_GR_LOGON_FAILURE                           = 101;//登录失败
   public static SUB_GR_LOGON_FINISH                            = 102;//登录成功

   public static MDM_GR_CONFIG                                  =202                                                                        //配置信息

   public static SUB_GR_CONFIG_COLUMN                =100                                                                        //列表配置
   public static SUB_GR_CONFIG_SERVER                =101                                                                        //房间配置
   public static SUB_GR_CONFIG_PROPERTY              =102                                                                        //道具配置
   public static SUB_GR_CONFIG_FINISH                =103                                                                        //配置完成
   public static SUB_GR_CONFIG_USER_RIGHT            =104                                                                        //玩家权限

   //其他信息
   public static DTP_GR_TABLE_PASSWORD				                = 1;//桌子密码
   public static DTP_GR_NICK_NAME						             = 10;//用户昵称
   public static DTP_GR_UNDER_WRITE						             = 12;//个性签名		
   public static DTP_GR_FACE_URL						                = 15;//头像URL	

   //用户信息-----------------------------------------------------------------
   public static MDM_GR_USER                                    = 203;

   public static SUB_GR_USER_SITDOWN                            = 3;//用户进入
   public static SUB_GR_USER_STANDUP                            = 4;//起立请求
   public static SUB_GR_USER_CHAIR_REQ                          = 10;//换桌
   public static SUB_GR_USER_CHAIR_INFO_REQ                     = 11;//用户信息
   public static SUB_GR_USER_USE_INTERACT                       = 14;//互动道具
   public static SUB_GR_USER_CHANGE_CHAIR                       = 15;//换座位
   public static SUB_GR_USER_CHANGESIT                   = 18;//服务端通知清空界面

   public static SUB_GR_USER_ENTER                              = 100;//用户进入
   public static SUB_GR_USER_SCORE                              = 101;//用户分数
   public static SUB_GR_USER_STATUS                             = 102;//用户状态
   public static SUB_GR_REQ_FAILURE                             = 103;//请求失败
   public static SUB_GR_USER_INTERACT                           = 105;//互动道具

   //////////////////////////////////////比赛模式///////////////////////////////
   public static MDM_GR_MATCH                               =210;//比赛命令

   public static SUB_GR_MATCH_INFO                          =1;//比赛信息
   public static SUB_GR_MATCH_RESULT                        =2;//比赛结果   
   public static  SUB_GR_MATCH_CONTINUE                     =3;//准备     
    public static SUB_GR_MATCH_RULE                          =2;//比赛规则
    public static SUB_GR_MATCH_FEE                           =3;//报名费用
    public static SUB_GR_MATCH_NUM                           =4;//等待人数
    public static SUB_GR_LEAVE_MATCH                         =5;//退出比赛
    public static SUB_GR_MATCH_SAFECARD                      =6;//保险提醒
    public static SUB_GR_MATCH_BUY_SAFECARD                  =7;//购买保险
    public static SUB_GR_MATCH_WAIT_TIP                      =8;//等待提示
   
    public static SUB_GR_MATCH_STATUS                        =10;//比赛状态
    public static SUB_GR_MATCH_USTATUS                       =11;//比赛状态        
    public static SUB_GR_MATCH_DESC                          =12;//比赛描述
    public static SUB_GR_MATCH_GOLDUPDATE                    =13;//金币更新
    public static SUB_GR_MATCH_ELIMINATE                     =14;//比赛淘汰
    public static SUB_GR_MATCH_REVIVE                        =15;//复活提醒
    public static SUB_GR_MATCH_USER_REVIVE                   =16;//用户复活
    public static SUB_GR_MATCH_PROMOTION                     =17;//晋级提醒
   /////////////////////////////////////////////////////////////////////////////

   //框架命令---------------------------------------------------------------------
   public static MDM_GF_FRAME                                   = 220;

   public static SUB_GF_GAME_OPTION						             = 1;//游戏配置
   public static SUB_GF_USER_READY                              = 2;//游戏准备

   public static SUB_GF_USER_CHAT						             = 10;//用户聊天
   public static SUB_GF_USER_EXPRESSION                         = 11;//用户表情
   public static SUB_GF_USER_VOICE						             = 12;//用户语音

   public static SUB_GF_GAME_STATUS                             = 100;//场景消息
   public static SUB_GF_GAME_SCENE                              = 101;//场景消息

   public static SUB_GF_GAME_SYSTEM_MESSAGE                     = 200;//系统消息

   public static SUB_GF_NOTICE_LOCKSERVERID                     = 503;//锁房拉回
   public static SUB_GF_JOIN_STATUS = 103;

   //游戏命令--------------------------------------------------------------------
   public static MDM_GF_GAME                                    = 200;

   //银行命令---------------------------------------------------------------------
   public static MDM_GR_INSURE = 205;

   public static SUB_GR_SAVE_SCORE_REQUEST = 3;//存款
   public static SUB_GR_TAKE_SCORE_REQUEST = 4;//取款

   public static SUB_GR_USER_INSURE_SUCCESS = 101;//成功
   public static SUB_GR_USER_INSURE_FAILURE = 102;//失败

   // 玩家状态
   public static PLAYER_FREE = 0
   public static PLAYER_PLAY = 1
   public static PLAYER_LOOK = 2
   public static PLAYER_GIVEUP = 3
   public static PLAYER_COMPARE_FAIL = 4
   public static PLAYER_ALLIN = 5
}

export class tagRechargeConfig {
   public ID: number;
   public cbCommodityType: number;//商品类型
   public cbPrice: number; //价格
   public cbAmount: number;
   public NormalGive: number;//默认赠送百分比
   public FirstGive: number;//首充赠送百分比
   public cbCommodityID: string;	//商品ID					


   public read(byte: MyByteArray): tagRechargeConfig {
       var result: tagRechargeConfig = new tagRechargeConfig();
       result.ID = byte.Pop_Byte();
       result.cbCommodityType = byte.Pop_Byte();
       result.cbPrice = byte.Pop_Int32();
       result.cbAmount = byte.Pop_Int32();
       result.NormalGive = byte.Pop_Score();
       result.FirstGive = byte.Pop_Score();
       result.cbCommodityID = byte.Pop_String(33);

       return result;
   }
}
