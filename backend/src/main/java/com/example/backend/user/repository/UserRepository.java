package com.example.backend.user.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.backend.user.entity.User;

import java.util.Optional;

//User: Entity, String: Typ von @Id
public interface UserRepository extends JpaRepository<User, Long> {
    //Spring stellt findBy Methode bereit. Mein Methodenname: findBy + Feldname
    //Spring macht SELECT * FROM user WHERE email = ?
    Optional<User> findByEmail(String email);

}
