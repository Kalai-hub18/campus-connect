<?php
use Firebase\JWT\JWT;
use Firebase\JWT\Key;


if(!function_exists('createJWT')){
    function createJWT($userData){
        $key=getenv('JWT_SECRET');
        $payload=[
            'iss'=>"http://localhost",
            'aud'=>"http://localhost",
            'iat'=>time(),
            'exp'=>time()+3600,
            'data'=>$userData 
        ];
          return JWT::encode($payload, $key, 'HS256');
    }
    
}
if(!function_exists('decodeJWT')){
    function decodeJWT($jwt){
        $key=getenv('JWT_SECRET');
        return JWT::decode ($jwt,new key($key ,'HS256'));
    }
}