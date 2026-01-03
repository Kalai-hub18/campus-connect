<?php
 
namespace Config;
 
use CodeIgniter\Config\Filters as BaseFilters;
// use CodeIgniter\Filters\Cors;
use CodeIgniter\Filters\CSRF;
use CodeIgniter\Filters\DebugToolbar;
use CodeIgniter\Filters\ForceHTTPS;
use CodeIgniter\Filters\Honeypot;
use CodeIgniter\Filters\InvalidChars;
use CodeIgniter\Filters\PageCache;
use CodeIgniter\Filters\PerformanceMetrics;
use CodeIgniter\Filters\SecureHeaders;
use App\Filters\JwtAuth; // ✅ Import JwtAuth
use App\Filters\Cors;
 
 
class Filters extends BaseFilters
{
    public array $aliases = [
        'csrf'          => CSRF::class,
        'toolbar'       => DebugToolbar::class,
        'honeypot'      => Honeypot::class,
        'invalidchars'  => InvalidChars::class,
        'secureheaders' => SecureHeaders::class,
        'cors'          => \App\Filters\Cors::class,
        'forcehttps'    => ForceHTTPS::class,
        'pagecache'     => PageCache::class,
        'performance'   => PerformanceMetrics::class,
        // 'jwt'           => JwtAuth::class, // ✅ Register JWT filter
    ];
 
    public array $required = [
        'before' => [
            'forcehttps', // Force Global Secure Requests
            'pagecache',
             // Web Page Caching
        ],
        'after' => [
            'pagecache',   // Web Page Caching
            'performance', // Performance Metrics
            'toolbar',     // Debug Toolbar
        ],
    ];
 
    public array $globals = [
        'before' => [
            'cors',
            // 'honeypot',
            // 'csrf',
            // 'invalidchars',
        ],
        'after' => [
            // 'honeypot',
            // 'secureheaders',
            'toolbar',
        ],
    ];
 
    // ✅ Method-specific filters (optional)
    public array $methods = [
   
    ];
 
    // ✅ Route-based filters (role-based)
    public array $filters = [
        'jwt' => [
            'before' => [
                'Admin/*',    // Protect admin routes
                'Member/*',  // Protect student routes
                'Donor/*',     // Protect user routes
            ]
        ],
        // 'cors' => [
        //     'before' => ['*'],
        //     'after' => ['*']
        // ]
    ];
 
    // Add CORS configuration
    public $corsOptions = [
        'allowedOrigins' => [
            '*',
            'http://localhost:5173',
            'http://localhost:3000',
            'http://your-frontend-domain.com',
            'https://your-frontend-domain.com',
            'https://test.vidhyavruksha.org',
        ],
        'allowedHeaders' => ['*'],
        'allowedMethods' => ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
        'exposedHeaders' => [''],
        'maxAge' => 3600,
        'supports_credentials' => true,
    ];
}