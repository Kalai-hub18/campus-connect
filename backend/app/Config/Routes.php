<?php

use App\Controllers\JobController;
use App\Controllers\UserController;
use CodeIgniter\Router\RouteCollection;

/**
 * @var RouteCollection $routes
 */
$routes->get('/', 'Home::index');

// Forgot password form view
$routes->get('forgot-password', 'AuthController::forgotPasswordForm');

// Reset password form view (for direct browser access)
$routes->get('reset-password/(:any)', 'AuthController::resetPasswordFormView/$1');

// Apply CORS filter to API routes
$routes->group('api', ['filter' => 'cors'], function($routes) {
    $routes->get('users', 'UserController::getUsers');
    $routes->post('register', 'AuthController::register');
    $routes->post('login', 'AuthController::login');
    $routes->post('auth/forgotPassword', 'AuthController::forgotPassword');
    $routes->get('auth/reset-password-form/(:any)', 'AuthController::resetPasswordForm/$1');
    $routes->post('auth/updatePassword', 'AuthController::updatePassword');
    $routes->get('auth/test-reset-token', 'AuthController::testResetToken');
    $routes->get('php-time-test', 'AuthController::phpTimeTest');
    
    $routes->get('test-cors', 'AuthController::testCors');
    
    // Handle OPTIONS requests for preflight
    $routes->options('register', 'AuthController::options');
    $routes->options('login', 'AuthController::options');
    $routes->options('users', 'AuthController::options');
    $routes->options('auth/forgotPassword','AuthController::options');
    $routes->options('auth/reset-password-form/(:any)','AuthController::options');
    $routes->options('auth/updatePassword','AuthController::options');
    $routes->options('test-cors', 'AuthController::options');
    $routes->options('createJob','JobController::options');
    $routes->options('getAllJobs','JobController::options');
    $routes->options('getJobsById/(:num)','JobController::options');
    $routes->options('deleteJobById/(:num)','JobController::options');
    $routes->options('EditJobById/(:num)','JobController::options');
    $routes->options('updateJobById/(:num)','JobController::options');
    $routes->options('Getcount/(:num)','JobController::options');
    $routes->options('getAllApplications/(:num)','JobController::options');
    $routes->options('updateApplicationStatus/(:num)','JobController::options');
$routes->options('getShortlistedCandidates/(:num)','JobController::options');
    $routes->options('getRecentActivities/(:num)', 'JobController::getRecentActivities/$1');
    $routes->options('updateRoundStatus', 'PositionStatusController::options');
    $routes->options('getAllPositionStatus', 'PositionStatusController::options');
    
    $routes->post('createJob', 'JobController::createJob');
    $routes->get('getAllJobs', 'JobController::getAllJobs');
    $routes->get('getJobsById/(:num)', 'JobController::getJobsById/$1');
    $routes->delete('deleteJobById/(:num)','JobController::deleteJobById/$1');
    $routes->get('EditJobById/(:num)','JobController::EditJobById/$1');
    $routes->put('updateJobById/(:num)','JobController::updateJobById/$1');
    $routes->get('Getcount/(:num)','JobController::Getcount/$1');
    $routes->get('getAllApplications/(:num)','JobController::getAllApplications/$1');
$routes->put('updateApplicationStatus/(:num)', 'JobController::updateApplicationsStatus/$1');
$routes->get('getShortlistedCandidates/(:num)', 'JobController::getShortlistedCandidates/$1');
$routes->get('getRecentActivities/(:num)', 'JobController::getRecentActivities/$1');
$routes->put('updateRoundStatus', 'PositionStatusController::updateRoundStatus');
$routes->get('getAllPositionStatus', 'PositionStatusController::getAllPositionStatus');


});



