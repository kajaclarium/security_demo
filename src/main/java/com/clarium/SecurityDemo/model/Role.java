package com.clarium.SecurityDemo.model;

import java.util.Collection;
import java.util.Iterator;
import java.util.Set;

public enum Role {
    ADMIN(Set.of(Permissions.USER_READ,Permissions.USER_WRITE,Permissions.USER_DELETE)),
    USER(Set.of(Permissions.USER_READ));

    public Set<Permissions> getPermissions() {
        return permissions;
    }

    private final Set<Permissions> permissions;

    Role(Set<Permissions> permissions) {
        this.permissions = permissions;
    }
}
