import { _decorator, log } from 'cc';
export class Param
{
    public static urlData:Array<any> = [];
    public static getUrlData(str:string):any//获得网页参数
    {
        Param.getURLParams(str);
        var data = Param.getUrlDataByName(str);
        return data;
    }
    public static getUrlDataByName( name ):any
    {
        for( var i = 0; i < Param.urlData.length; i++ )
        {
            if( Param.urlData[ i ].name == name )
            {
                return Param.urlData[ i ].data;
            }
        }
        return null;
    }
    public static getURLParams( name:string ):void
    {
        var reg = new RegExp( "(^|&)" + name + "=([^&]*)(&|$)", "i" );
        var r = location.search.substr( 1 ).match( reg );
        if( null == r )
        {
            return;
        }
        var userName:string;
        try
        {
            userName = decodeURIComponent( r[ 2 ] );
        }
        catch( e )
        {
            log( "decodeURIComponent" + r[ 2 ] + "出错" );
            return;
        }
        Param.setUrlData( name, userName );
    }
    public static setUrlData( urlname, urldata ):void
    {
        for( var i = 0; i < Param.urlData.length; i++ )
        {
            if( Param.urlData[ i ].name == urlname )
            {
                Param.urlData[ i ].data = urldata;
                return;
            }
        }
        Param.urlData.push( { name:urlname, data:urldata } );
    }
}