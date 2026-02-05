USE master;
GO

IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = 'dot_intern')
BEGIN
    CREATE DATABASE dot_intern;
    PRINT 'Database dot_intern created.';
END
ELSE
BEGIN
    PRINT 'Database dot_intern already exists.';
END
GO

-- Connect permissions for 'myadmin'
USE dot_intern;
GO

-- Create a user for the login 'myadmin' if it doesn't exist
IF NOT EXISTS (SELECT * FROM sys.database_principals WHERE name = 'myadmin')
BEGIN
    CREATE USER myadmin FOR LOGIN myadmin;
    ALTER ROLE db_owner ADD MEMBER myadmin;
    PRINT 'User myadmin granted db_owner access to dot_intern.';
END
GO
